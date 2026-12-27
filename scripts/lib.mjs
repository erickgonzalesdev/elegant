import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const SITES_JSON = path.join(ROOT, 'src/data/sites.json');
export const THUMBS_DIR = path.join(ROOT, 'public/thumbs');
export const USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

/** Hostname-based slug used as the thumbnail filename. */
export function slugFor(url) {
  const host = new URL(url).host.replace(/^www\./i, '');
  return host
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** WebP filename inside public/thumbs/ for a site entry. */
export function thumbFor(site) {
  const base = site.image ? site.image.replace(/\.[a-z0-9]+$/i, '') : slugFor(site.url);
  return `${base}.webp`;
}

export function readSites() {
  return JSON.parse(fs.readFileSync(SITES_JSON, 'utf8'));
}

export function writeSites(sites) {
  fs.writeFileSync(SITES_JSON, JSON.stringify(sites, null, 2) + '\n');
}

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function cleanText(text) {
  return decodeEntities(text.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

/** thum.io source viewport is 1200x1200; cropping to 750 tall gives 800x500 after width/800. */
export function shotUrl(url) {
  return `https://image.thum.io/get/width/800/crop/750/noanimate/${url}`;
}

/** Rough "is there anything on this page?" score: mean channel standard deviation. */
async function visualScore(buffer) {
  try {
    const stats = await sharp(buffer).stats();
    const rgb = stats.channels.slice(0, 3);
    return rgb.reduce((sum, channel) => sum + channel.stdev, 0) / rgb.length;
  } catch {
    return 0;
  }
}

async function fetchThumbnail(url, attempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const res = await fetch(shotUrl(url), {
        headers: { 'user-agent': USER_AGENT, accept: 'image/png,image/*;q=0.8' },
        redirect: 'follow',
        signal: AbortSignal.timeout(75_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const type = res.headers.get('content-type') ?? '';
      if (!type.startsWith('image/png')) throw new Error(`expected PNG, got ${type || 'no content-type'}`);
      const buf = Buffer.from(await res.arrayBuffer());
      // PNG magic bytes; guard against loading placeholders or empty bodies.
      if (buf.length < 1000 || buf.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
        throw new Error('response was not a usable PNG screenshot');
      }
      return buf;
    } catch (err) {
      lastError = err;
      if (attempt < attempts) await sleep(1500 * attempt);
    }
  }
  throw lastError;
}

/** Fallback screenshot service with a modern browser (thum.io is rejected by some sites). */
async function fetchMicrolink(url) {
  const api =
    `https://api.microlink.io/?url=${encodeURIComponent(url)}` +
    `&screenshot=true&meta=false&viewport.width=1200&viewport.height=750`;
  const res = await fetch(api, {
    headers: { 'user-agent': USER_AGENT, accept: 'application/json' },
    signal: AbortSignal.timeout(75_000),
  });
  if (!res.ok) throw new Error(`microlink HTTP ${res.status}`);
  const data = await res.json();
  const shot = data?.data?.screenshot?.url;
  if (!shot) throw new Error('microlink returned no screenshot');
  const imageRes = await fetch(shot, {
    headers: { 'user-agent': USER_AGENT },
    signal: AbortSignal.timeout(75_000),
  });
  if (!imageRes.ok) throw new Error(`microlink image HTTP ${imageRes.status}`);
  const buf = Buffer.from(await imageRes.arrayBuffer());
  if (buf.length < 1000) throw new Error('microlink image too small');
  return buf;
}

/** Download a direct image URL (official app screenshot or project asset). */
async function fetchImage(url, referer) {
  const res = await fetch(url, {
    headers: {
      'user-agent': USER_AGENT,
      accept: 'image/*,*/*;q=0.8',
      ...(referer ? { referer } : {}),
    },
    redirect: 'follow',
    signal: AbortSignal.timeout(75_000),
  });
  if (!res.ok) throw new Error(`imageUrl HTTP ${res.status}`);
  const type = res.headers.get('content-type') ?? '';
  if (!type.startsWith('image/')) throw new Error(`imageUrl returned ${type || 'no content-type'}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1000) throw new Error('imageUrl response too small');
  return buf;
}

/**
 * Fetch an 800x500 thumbnail for a site entry and save it as WebP at `destPath`.
 *
 * - `site.imageUrl` downloads a direct image (e.g. an official app screenshot).
 * - `site.screenshot` captures a different page than `site.url` (e.g. an app view).
 * - Otherwise `site.url` is captured via thum.io, falling back to Microlink when
 *   thum.io fails or returns an obviously blank page.
 * - `site.fit: "contain"` pads to 8:5 instead of cropping (for taller screenshots).
 */
export async function downloadThumb(site, destPath) {
  const captureUrl = site.screenshot || site.url;
  let buffer;
  let source = 'thum.io';
  let thumError;

  if (site.imageUrl) {
    buffer = await fetchImage(site.imageUrl, site.url);
    source = 'imageUrl';
  } else {
    try {
      buffer = await fetchThumbnail(captureUrl);
    } catch (err) {
      thumError = err;
    }

    let score = buffer ? await visualScore(buffer) : -1;

    if (score < 10) {
      try {
        const fallback = await fetchMicrolink(captureUrl);
        const fallbackScore = await visualScore(fallback);
        if (!buffer || fallbackScore > score) {
          buffer = fallback;
          score = fallbackScore;
          source = 'microlink';
        }
      } catch (err) {
        if (!buffer) {
          throw new Error(
            `thum.io failed (${thumError?.message ?? 'unknown'}) and microlink failed (${err.message})`,
          );
        }
      }
    }

    if (!buffer) {
      throw thumError ?? new Error('no screenshot returned');
    }
  }

  await fs.promises.mkdir(path.dirname(destPath), { recursive: true });
  const fit = site.fit === 'contain' ? 'contain' : 'cover';
  const resized = sharp(buffer).resize(
    800,
    500,
    fit === 'contain'
      ? { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } }
      : { fit: 'cover', position: 'top' },
  );
  const info = await resized.flatten({ background: '#ffffff' }).webp({ quality: 80, effort: 4 }).toFile(destPath);
  return { bytes: info.size, width: info.width, height: info.height, source, fit };
}
