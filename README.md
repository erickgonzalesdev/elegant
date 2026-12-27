# elegant

_A gallery of elegant web design_ — in the spirit of r/unixporn and r/unixart, but for websites.

A hand-picked collection of minimal, suckless, and quietly beautiful web design and web apps. Built with [Astro](https://astro.build/) and output as plain static files for Cloudflare Pages. No client-side JavaScript, no web fonts, no analytics, one hand-written stylesheet.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into dist/
npm run preview  # preview the production build
```

Requires Node 22.23.4 or newer (pinned in `.nvmrc`).

## Deploying to Cloudflare

This is a fully static site: no adapter, no functions, no server runtime. `wrangler.jsonc` tells Wrangler to publish `dist/` as static assets and serve `404.html` for unknown paths.

### Git integration (Workers Builds)

1. The repository is already on GitHub at https://github.com/erickgonzalesdev/elegant.
2. In the Cloudflare dashboard, open **Workers & Pages → Create** and connect the repository.
3. Use these build settings:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
   - **Node version**: read from `.nvmrc` (22.24.0); you can also set `NODE_VERSION=22` in the project's environment variables
4. Save and deploy. Every push to the production branch redeploys automatically, and pull requests get preview URLs.

If you created a classic **Pages** project instead, set the build command to `npm run build` and the build output directory to `dist`, or deploy directly with `npx wrangler pages deploy dist --project-name elegant`.

Optional environment variables:

- `PUBLIC_REPO_URL` — defaults to `https://github.com/erickgonzalesdev/elegant`. Override if you fork or rename the repo; enables the "Suggest" link in the header and the GitHub link in the footer.
- `SITE` — e.g. `https://elegant.example.com`. Overrides the canonical site URL if you attach a custom domain.
- `BASE_PATH` — only needed if you serve the site from a sub-path; leave unset for Cloudflare.

### Direct deploy

```sh
npm run build
npx wrangler deploy
```

## Adding or editing a site

Everything lives in one file: [`src/data/sites.ts`](src/data/sites.ts).

```ts
{
  name: 'Example',
  url: 'https://example.com/',
  category: 'minimal', // suckless | minimal | elegant | reading | apps | small-web
  description: 'One or two sentences on why it is great.',
  // featured: true,   // optional: appears in "Start here" on the homepage
}
```

Categories and their blurbs are defined at the top of the same file. The homepage, category pages, and `/sites.json` are all generated from this data.

## Structure

```text
src/
  data/sites.ts             # the whole gallery (54 sites, 6 categories)
  layouts/Base.astro        # HTML shell, meta tags, skip link
  components/Header.astro
  components/Footer.astro
  components/SiteList.astro # numbered list of entries
  pages/index.astro         # hero, Start here picks, all categories
  pages/category/[category].astro
  pages/about.astro
  pages/404.astro
  pages/sites.json.ts       # machine-readable catalogue
  styles/global.css         # the only stylesheet
  lib/site.ts               # base-path helper and site constants
public/
  favicon.svg
.nvmrc                      # Node version for Cloudflare
wrangler.jsonc              # Cloudflare static assets config (serves dist/)
```

## Licence

The code is yours to reuse. Site descriptions are original text; linked sites belong to their respective owners. No affiliation is implied.
