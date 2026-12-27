# leanweb

A hand-picked showcase of minimal, suckless, and elegant web design and web apps.

Built with [Astro](https://astro.build/), output as plain static files for GitHub Pages. No client-side JavaScript, no web fonts, no analytics, one hand-written stylesheet.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into dist/
npm run preview  # preview the production build
```

Requires Node 22.23.4 or newer.

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually).

The workflow in `.github/workflows/deploy.yml` builds the site and publishes `dist/`. It automatically sets:

- `SITE` to `https://<owner>.github.io`
- `BASE_PATH` to `/<repo>` (or `/` when the repo is `<owner>.github.io`)
- `PUBLIC_REPO_URL` to the GitHub repository, which enables the "Suggest" and "sites.json / GitHub" links

For a custom domain, update `SITE` and `BASE_PATH` in the workflow, then add the domain in GitHub Pages settings.

To preview a project-page build locally:

```sh
SITE=https://example.github.io BASE_PATH=/showcase npm run build && npm run preview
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

```
src/
  data/sites.ts             # the whole catalogue (50 sites, 6 categories)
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
  .nojekyll
```

## Licence

The code is yours to reuse. Site descriptions are original text; linked sites belong to their respective owners. No affiliation is implied.
