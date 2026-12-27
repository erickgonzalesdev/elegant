#!/usr/bin/env node
import path from 'node:path';
import {
  THUMBS_DIR,
  USER_AGENT,
  cleanText,
  downloadThumb,
  readSites,
  slugFor,
  thumbFor,
  writeSites,
} from './lib.mjs';

const USAGE = `Usage: npm run add -- <url> [options]

Options:
  -n, --name "..."        Display name (defaults to page title)
  -d, --description "..." One-line description (defaults to meta description)
      --image name        Custom thumbnail filename (without extension)
      --screenshot URL    Page to screenshot instead of <url>
      --image-url URL     Direct image URL to use for the thumbnail
      --fit cover|contain How to fit the source into 800x500 (default: cover)

Examples:
  npm run add -- https://example.com/
  npm run add -- example.com --name "Example" --description "A tiny, fast site worth seeing."

The script fetches an 800x500 thumbnail into public/thumbs/, reads <title> and meta
description when not provided, and appends the entry to src/data/sites.json. Use
--screenshot or --image-url for apps whose landing page is not the best view.`;

function parseArgs(argv) {
  const args = { positional: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--name' || arg === '-n') args.name = argv[++i];
    else if (arg === '--description' || arg === '-d') args.description = argv[++i];
    else if (arg === '--image') args.image = argv[++i];
    else if (arg === '--screenshot') args.screenshot = argv[++i];
    else if (arg === '--image-url') args.imageUrl = argv[++i];
    else if (arg === '--fit') args.fit = argv[++i];
    else if (arg === '--help' || arg === '-h') args.help = true;
    else args.positional.push(arg);
  }
  return args;
}

function normalizeUrl(input) {
  const raw = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  return new URL(raw).toString();
}

function metaContent(html, attr, value) {
  const tags = html.match(new RegExp(`<meta\\b[^>]*>`, 'gi')) ?? [];
  for (const tag of tags) {
    const attrMatch = tag.match(new RegExp(`\\b${attr}=["']([^"']+)["']`, 'i'));
    if (!attrMatch || attrMatch[1].toLowerCase() !== value.toLowerCase()) continue;
    const contentMatch = tag.match(/\bcontent=(?:"([^"]*)"|'([^']*)')/i);
    if (contentMatch) return contentMatch[1] ?? contentMatch[2] ?? '';
  }
  return '';
}

async function fetchMeta(url) {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml' },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) return {};
    const html = await res.text();
    const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
    const name = cleanText(metaContent(html, 'property', 'og:site_name') || titleTag);
    let description = cleanText(
      metaContent(html, 'property', 'og:description') || metaContent(html, 'name', 'description'),
    );
    if (description.length > 220) {
      description = `${description.slice(0, 217).replace(/\s+\S*$/, '')}…`;
    }
    return { name, description };
  } catch {
    return {};
  }
}

const args = parseArgs(process.argv.slice(2));
if (args.help || args.positional.length === 0) {
  console.log(USAGE);
  process.exit(args.help ? 0 : 1);
}

let url;
try {
  url = normalizeUrl(args.positional[0]);
} catch {
  console.error(`Not a valid URL: ${args.positional[0]}`);
  process.exit(1);
}

if (args.screenshot) {
  try {
    args.screenshot = normalizeUrl(args.screenshot);
  } catch {
    console.error(`Not a valid --screenshot URL: ${args.screenshot}`);
    process.exit(1);
  }
}

if (args.imageUrl) {
  try {
    args.imageUrl = new URL(args.imageUrl).toString();
  } catch {
    console.error(`Not a valid --image-url: ${args.imageUrl}`);
    process.exit(1);
  }
}

if (args.fit && args.fit !== 'cover' && args.fit !== 'contain') {
  console.error('--fit must be "cover" or "contain"');
  process.exit(1);
}

const sites = readSites();
const normalized = (value) => value.replace(/\/+$/, '');
if (sites.some((site) => normalized(site.url) === normalized(url))) {
  console.error(`Already in src/data/sites.json: ${url}`);
  process.exit(1);
}

const meta = args.name && args.description ? {} : await fetchMeta(url);
const name = args.name || meta.name || new URL(url).host.replace(/^www\./, '');
const description = args.description ?? meta.description ?? '';
if (!description) {
  console.warn('No description found — edit src/data/sites.json afterwards to write one.');
}

let image = args.image;
if (!image) {
  const used = new Set(sites.map(thumbFor));
  const base = slugFor(url);
  if (used.has(`${base}.webp`)) {
    let n = 2;
    while (used.has(`${base}-${n}.webp`)) n++;
    image = `${base}-${n}`;
  }
}

const entry = {
  name,
  url,
  description,
  ...(image ? { image } : {}),
  ...(args.screenshot ? { screenshot: args.screenshot } : {}),
  ...(args.imageUrl ? { imageUrl: args.imageUrl } : {}),
  ...(args.fit ? { fit: args.fit } : {}),
};
const file = thumbFor(entry);
const dest = path.join(THUMBS_DIR, file);

console.log(`Fetching thumbnail for ${entry.screenshot || entry.imageUrl || url} …`);
try {
  const info = await downloadThumb(entry, dest);
  console.log(
    `Saved public/thumbs/${file} (${info.width}x${info.height}, ${(info.bytes / 1024).toFixed(0)} KB via ${info.source})`,
  );
} catch (err) {
  console.error(`Thumbnail failed: ${err.message}`);
  console.error('Entry not added. Retry, or drop a 800x500 WebP into public/thumbs/ yourself.');
  process.exit(1);
}

sites.push(entry);
writeSites(sites);
console.log(`\nAdded to src/data/sites.json:\n${JSON.stringify(entry, null, 2)}`);
console.log('\nRun `npm run dev` to see it in the gallery.');
