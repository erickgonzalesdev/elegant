/** Normalised Astro `base`, always ending with a slash. */
export const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Resolve a path relative to the site root (base-aware). */
export function href(path = ''): string {
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

export const SITE_NAME = 'elegant';
export const SITE_TITLE = 'elegant — a gallery of elegant web apps & design';
export const SITE_TAGLINE =
  'A hand-picked gallery of minimal, suckless & elegant web apps and web design.';

/** Link to the source repository; override with PUBLIC_REPO_URL for forks. */
export const REPO_URL =
  import.meta.env.PUBLIC_REPO_URL ?? 'https://github.com/erickgonzalesdev/elegant';
