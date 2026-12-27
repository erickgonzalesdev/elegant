import type { APIRoute } from 'astro';
import { sites } from '../data/sites';
import { SITE_TAGLINE, href } from '../lib/site';

export const GET: APIRoute = () => {
  const body = {
    name: 'elegant',
    description: SITE_TAGLINE,
    count: sites.length,
    sites: sites.map((site) => ({
      index: site.index,
      name: site.name,
      url: site.url,
      description: site.description,
      host: site.host,
      image: href(`thumbs/${site.thumb}`),
      ...(site.repo ? { repo: site.repo } : {}),
    })),
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
