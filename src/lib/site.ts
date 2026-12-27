/** Normalised Astro `base`, always ending with a slash. */
export const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Resolve a path relative to the site root (base-aware). */
export function href(path = ''): string {
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

export const SITE_NAME = 'leanweb';
export const SITE_TITLE = 'leanweb — minimal, suckless & elegant web design';
export const SITE_TAGLINE =
  'A hand-picked showcase of minimal, suckless & elegant web design and web apps.';

/** Optional link to the source repository (set in the deploy workflow). */
export const REPO_URL = import.meta.env.PUBLIC_REPO_URL ?? '';
