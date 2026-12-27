import rawSites from './sites.json';

export interface SiteInput {
  name: string;
  url: string;
  description: string;
  /**
   * Optional base filename (without extension) for the thumbnail in public/thumbs/.
   * Defaults to a slug of the hostname, e.g. "suckless-org".
   */
  image?: string;
}

export interface Site extends SiteInput {
  /** One-based position in the gallery. */
  index: number;
  /** Hostname without a leading "www.". */
  host: string;
  /** WebP filename inside public/thumbs/. */
  thumb: string;
}

/** Hostname slug used for the default thumbnail filename. */
export function slugFor(url: string): string {
  const host = new URL(url).host.replace(/^www\./i, '');
  return host
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** WebP filename inside public/thumbs/ for an entry. */
export function thumbFor(site: Pick<SiteInput, 'url' | 'image'>): string {
  const base = site.image ? site.image.replace(/\.[a-z0-9]+$/i, '') : slugFor(site.url);
  return `${base}.webp`;
}

export const sites: Site[] = (rawSites as SiteInput[]).map((site, i) => {
  const host = new URL(site.url).host.replace(/^www\./i, '');
  return { ...site, index: i + 1, host, thumb: thumbFor(site) };
});
