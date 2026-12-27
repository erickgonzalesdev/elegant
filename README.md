# elegant

_A gallery of elegant web apps._

A hand-picked, uncategorized gallery of minimal, suckless, and quietly beautiful web apps, each shown with an 800×500 screenshot. Every entry shows the app itself, not its marketing homepage or repository page. Built with [Astro](https://astro.build/) and output as plain static files for Cloudflare. No client-side JavaScript, no web fonts, no analytics, one hand-written stylesheet.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into dist/
npm run preview  # preview the production build
```

Requires Node 22.23.4 or newer (pinned in `.nvmrc`).

## Adding an app

### Quick way

```sh
npm run add -- https://example.com/
npm run add -- example.com --name "Example" --description "A tiny, fast app worth seeing."
```

`npm run add` grabs an 800×500 screenshot into `public/thumbs/<host-slug>.webp`, reads the page title and meta description when you don't pass them, and appends the entry to `src/data/sites.json`. Review the auto-filled name/description afterwards — hand-written ones are always better.

### Manual way

1. Add an entry to `src/data/sites.json`:

   ```json
   {
     "name": "Example",
     "url": "https://example.com/",
     "description": "A tiny, fast app worth seeing."
   }
   ```

   The thumbnail filename is derived from the hostname (`example-com.webp`). If the hostname slug is already taken — or you want a different name — add `"image": "my-custom-name"` and save `public/thumbs/my-custom-name.webp`.

   For web apps, the homepage is often not the best view. Optional fields control the thumbnail source:

   ```json
   {
     "name": "Miniflux",
     "url": "https://miniflux.app/",
     "description": "A minimalist, opinionated feed reader.",
     "imageUrl": "https://miniflux.app/images/entry_view.png",
     "fit": "contain"
   }
   ```

   - `screenshot` — page URL to capture instead of `url` (for example a public app view).
   - `imageUrl` — direct image URL to download (for example an official app screenshot).
   - `fit` — `"cover"` (default, fills the frame) or `"contain"` (pads wide or tall screenshots onto white so the whole UI stays visible).
   - `repo` — optional source repository URL, shown as a small "Source" link under the card.

2. Fetch the missing screenshot:

   ```sh
   npm run thumbs          # only downloads missing thumbnails
   npm run thumbs -- --force   # re-fetch all of them
   ```

   Or drop your own 800×500 image into `public/thumbs/<name>.webp` — the script leaves existing files alone.

Thumbnails are fetched from [thum.io](https://thum.io/) and converted to WebP with `sharp`; when thum.io returns a blocked or blank page, the scripts fall back to Microlink for that screenshot. Entries with `imageUrl` download that image directly, and entries with `screenshot` capture that page instead of the main URL. They are committed to the repo, so the deployed site makes no third-party requests. `npm run add` and `npm run thumbs` use the screenshot services at add-time only.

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

## Structure

```text
src/
  data/sites.json           # the gallery entries (name, url, description, optional image/screenshot/imageUrl/fit/repo)
  data/sites.ts             # types, hostname slugs and thumbnail-name helpers
  layouts/Base.astro        # HTML shell, meta tags, skip link
  components/Header.astro
  components/Footer.astro
  pages/index.astro         # hero + simple thumbnail gallery
  pages/about.astro
  pages/404.astro
  pages/sites.json.ts       # machine-readable gallery
  styles/global.css         # the only stylesheet
  lib/site.ts               # base-path helper and site constants
scripts/
  add-site.mjs              # `npm run add -- <url>` (metadata + thumbnail + entry)
  thumbs.mjs                # `npm run thumbs` (fetch missing screenshots)
  lib.mjs                   # shared thumbnail helpers
public/
  thumbs/                   # committed 800x500 WebP screenshots
  favicon.svg
.nvmrc                      # Node version for Cloudflare
wrangler.jsonc              # Cloudflare static assets config (serves dist/)
```

## Licence

The code is yours to reuse. Site descriptions are original text; linked sites and their screenshots belong to their respective owners. No affiliation is implied.
