#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { THUMBS_DIR, downloadThumb, readSites, thumbFor } from './lib.mjs';

const force = process.argv.includes('--force');
const sites = readSites();

const pending = sites.filter((site) => {
  const file = path.join(THUMBS_DIR, thumbFor(site));
  return force || !fs.existsSync(file);
});

console.log(
  `Thumbnails: ${sites.length} sites, ${pending.length} to fetch${force ? ' (--force)' : ''}.`,
);
if (pending.length === 0) process.exit(0);

const limit = 3;
let cursor = 0;
const failures = [];

async function worker() {
  while (true) {
    const i = cursor++;
    if (i >= pending.length) return;
    const site = pending[i];
    const file = thumbFor(site);
    const dest = path.join(THUMBS_DIR, file);
    try {
      const info = await downloadThumb(site, dest);
      let via = '';
      if (info.source === 'microlink') via = ', fallback microlink';
      else if (info.source === 'imageUrl') via = ', official image';
      console.log(
        `  ok   ${file} (${info.width}x${info.height}, ${(info.bytes / 1024).toFixed(0)} KB${via}) <- ${site.name}`,
      );
    } catch (err) {
      console.error(`  FAIL ${file} <- ${site.screenshot || site.imageUrl || site.url}: ${err.message}`);
      failures.push({ site, err });
    }
  }
}

await Promise.all(Array.from({ length: Math.min(limit, pending.length) }, () => worker()));

if (failures.length > 0) {
  console.error(`\n${failures.length} thumbnail(s) failed. Re-run \`npm run thumbs\` to retry.`);
  process.exit(1);
}

console.log('All thumbnails ready.');
