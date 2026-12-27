import type { APIRoute } from 'astro';
import { categories, sites } from '../data/sites';
import { SITE_TAGLINE } from '../lib/site';

export const GET: APIRoute = () => {
  const body = {
    name: 'elegant',
    description: SITE_TAGLINE,
    count: sites.length,
    categories,
    sites,
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
