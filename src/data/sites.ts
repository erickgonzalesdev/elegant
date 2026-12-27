export type CategoryId =
  | 'suckless'
  | 'minimal'
  | 'elegant'
  | 'reading'
  | 'apps'
  | 'small-web';

export interface Category {
  id: CategoryId;
  name: string;
  blurb: string;
}

export interface Site {
  name: string;
  url: string;
  category: CategoryId;
  description: string;
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: 'suckless',
    name: 'Suckless',
    blurb:
      'Software philosophy in practice: do one thing well, keep it small, keep it hackable.',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    blurb:
      'The least page that does the job — often just HTML, a little CSS, and nothing to prove.',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    blurb:
      'Restraint as an aesthetic: considered typography, generous space, and craft in the details.',
  },
  {
    id: 'reading',
    name: 'Reading',
    blurb:
      'Text-first sites that load instantly, stay out of the way, and respect your attention.',
  },
  {
    id: 'apps',
    name: 'Apps',
    blurb: 'Small, sharp web tools that focus on one job and stay out of your way.',
  },
  {
    id: 'small-web',
    name: 'Small web',
    blurb:
      'Clubs, directories, search engines, and manifestos for a lighter, weirder web.',
  },
];

const siteList: Site[] = [
  // ── Suckless ────────────────────────────────────────────────────────────
  {
    name: 'suckless.org',
    url: 'https://suckless.org/',
    category: 'suckless',
    description:
      'Home of dwm, st, dmenu, and a stubborn belief in small, auditable C. Where the philosophy gets its name.',
    featured: true,
  },
  {
    name: '9front',
    url: 'https://9front.org/',
    category: 'suckless',
    description:
      "The Plan 9 fork that refuses to age: a complete operating system and one of the web's great plain-HTML homes.",
  },
  {
    name: 'Plan 9 from Bell Labs',
    url: 'https://9p.io/plan9/',
    category: 'suckless',
    description:
      "Unix's distributed successor, still documented by Bell Labs in plain, hand-kept HTML.",
  },
  {
    name: 'cat-v.org',
    url: 'https://cat-v.org/',
    category: 'suckless',
    description:
      'A sprawling archive of essays on simplicity, Plan 9, and the real costs of complexity.',
  },
  {
    name: 'OpenBSD',
    url: 'https://www.openbsd.org/',
    category: 'suckless',
    description:
      'An operating system site as plain and deliberate as the software it describes.',
  },
  {
    name: 'werc',
    url: 'https://werc.cat-v.org/',
    category: 'suckless',
    description:
      'A minimalist web framework from the Plan 9 tradition: files, shell scripts, no database, no ceremony.',
  },

  // ── Minimal ─────────────────────────────────────────────────────────────
  {
    name: 'Hacker News',
    url: 'https://news.ycombinator.com/',
    category: 'minimal',
    description:
      'A single table of links and comments, barely changed in two decades. Fast, dense, and unapologetic.',
  },
  {
    name: 'CNN Lite',
    url: 'https://lite.cnn.com/',
    category: 'minimal',
    description:
      "The day's news boiled down to headlines and text — no video, no pop-ups, no scripts.",
    featured: true,
  },
  {
    name: 'NPR Text',
    url: 'https://text.npr.org/',
    category: 'minimal',
    description: 'A text-only NPR front page: story lists, bylines, and links. Nothing else.',
  },
  {
    name: 'DuckDuckGo Lite',
    url: 'https://lite.duckduckgo.com/lite/',
    category: 'minimal',
    description:
      "The search engine's bare-bones HTML interface, built for slow connections and old browsers.",
  },
  {
    name: 'Craigslist',
    url: 'https://www.craigslist.org/',
    category: 'minimal',
    description:
      'Classifieds in the plainest layout on the web. It has barely changed, and it still works.',
  },
  {
    name: 'Berkshire Hathaway',
    url: 'https://www.berkshirehathaway.com/',
    category: 'minimal',
    description:
      "One of the world's largest companies, with a website that looks untouched since the late '90s.",
  },
  {
    name: 'wttr.in',
    url: 'https://wttr.in/',
    category: 'minimal',
    description:
      'Weather in the browser or terminal, drawn in ANSI colour and plain text. Charmingly minimal.',
  },
  {
    name: 'Legible News',
    url: 'https://legiblenews.com/',
    category: 'minimal',
    description:
      "A clean, quiet digest of the day's news, built for reading rather than scrolling.",
  },

  // ── Elegant ─────────────────────────────────────────────────────────────
  {
    name: 'Steph Ango',
    url: 'https://stephango.com/',
    category: 'elegant',
    description:
      'Essays and notes on software, design, and living deliberately, set in warm type on a generous page.',
    featured: true,
  },
  {
    name: 'Paco Coursey',
    url: 'https://paco.me/',
    category: 'elegant',
    description:
      'A tiny personal site that makes every pixel count: fine typography, soft motion, nothing extra.',
  },
  {
    name: 'Rauno Freiberg',
    url: 'https://rauno.me/',
    category: 'elegant',
    description:
      "A design engineer's portfolio and craft notes, full of small details that make interfaces feel alive.",
  },
  {
    name: 'Nikita Prokopov',
    url: 'https://tonsky.me/',
    category: 'elegant',
    description:
      'Crisp, opinionated writing on typography, interface design, and tools, from the maker of Fira Code.',
  },
  {
    name: 'Hundred Rabbits',
    url: 'https://100r.co/',
    category: 'elegant',
    description:
      "An off-grid art collective's living library of sailing, small software, and hand-made tools.",
  },
  {
    name: 'XXIIVV Wiki',
    url: 'https://wiki.xxiivv.com/site/home.html',
    category: 'elegant',
    description:
      "Devine Lu Linvega's sprawling personal wiki — notes on software, art, and living, laid out like a hand-kept notebook.",
  },
  {
    name: 'The Monospace Web',
    url: 'https://owickstrom.github.io/the-monospace-web/',
    category: 'elegant',
    description:
      'A whole design system built on a single monospace grid — tables, forms, and even diagrams included.',
    featured: true,
  },
  {
    name: 'Bartosz Ciechanowski',
    url: 'https://ciechanow.ski/',
    category: 'elegant',
    description: 'Interactive explanations of how the world works, crafted like museum exhibits.',
  },
  {
    name: 'Sam Who',
    url: 'https://samwho.dev/',
    category: 'elegant',
    description:
      'Visual essays on backend engineering — hash tables, load balancers — drawn with care and playful clarity.',
  },

  // ── Reading ─────────────────────────────────────────────────────────────
  {
    name: 'Dan Luu',
    url: 'https://danluu.com/',
    category: 'reading',
    description:
      'Plain HTML, zero JavaScript, and some of the sharpest long-form writing on engineering and organisations.',
  },
  {
    name: 'Julia Evans',
    url: 'https://jvns.ca/',
    category: 'reading',
    description:
      'Friendly, practical writing on debugging, networking, and systems, on a fast hand-made site.',
  },
  {
    name: 'Idle Words',
    url: 'https://idlewords.com/',
    category: 'reading',
    description:
      "Maciej Cegłowski's essays and talks: funny, furious, and set in bare HTML.",
  },
  {
    name: 'Paul Graham',
    url: 'https://paulgraham.com/',
    category: 'reading',
    description: 'Decades of essays on startups and thinking, in dense HTML that loads before you blink.',
  },
  {
    name: 'Fabien Sanglard',
    url: 'https://fabiensanglard.net/',
    category: 'reading',
    description:
      'Deep dives into game engines and graphics history, with clean retro typography and no nonsense.',
  },
  {
    name: 'Low-tech Magazine',
    url: 'https://solar.lowtechmagazine.com/',
    category: 'reading',
    description:
      'A solar-powered magazine that shrinks its design to match the weather and the available energy.',
    featured: true,
  },
  {
    name: 'Gwern',
    url: 'https://gwern.net/',
    category: 'reading',
    description:
      'An endlessly deep personal wiki with typography and tooling crafted for long reading.',
  },
  {
    name: 'Derek Sivers',
    url: 'https://sive.rs/',
    category: 'reading',
    description: 'Short, direct essays and book notes on a plain, generous personal site.',
  },

  // ── Apps ────────────────────────────────────────────────────────────────
  {
    name: 'Sourcehut',
    url: 'https://sr.ht/',
    category: 'apps',
    description:
      'A code forge built around mailing lists and plain HTML, with no JavaScript and pages that load in a blink.',
    featured: true,
  },
  {
    name: 'gamja',
    url: 'https://codeberg.org/emersion/gamja',
    category: 'apps',
    description:
      'A simple, self-hostable IRC web client from the maker of soju — clean, focused, and free of clutter.',
  },
  {
    name: 'Mox',
    url: 'https://www.xmox.nl/',
    category: 'apps',
    description:
      'A modern, all-in-one mail server with webmail and a clean admin interface — self-hosting email without the sprawl.',
  },
  {
    name: 'Miniflux',
    url: 'https://miniflux.app/',
    category: 'apps',
    description:
      'A minimalist, opinionated feed reader you can self-host: one binary, keyboard shortcuts, and a calm reading view.',
  },
  {
    name: 'Bear Blog',
    url: 'https://bearblog.dev/',
    category: 'apps',
    description: 'A no-nonsense blogging platform: tiny pages, no trackers, and a pleasant editor.',
  },
  {
    name: 'Mataroa',
    url: 'https://mataroa.blog/',
    category: 'apps',
    description:
      'A minimalist blogging service with a clean writing desk and no engagement metrics.',
  },
  {
    name: 'Monkeytype',
    url: 'https://monkeytype.com/',
    category: 'apps',
    description: 'A typing test stripped back to words, a caret, and quiet focus.',
  },
  {
    name: 'Excalidraw',
    url: 'https://excalidraw.com/',
    category: 'apps',
    description: 'Hand-drawn-style whiteboarding with a tiny toolbar and a fast canvas.',
  },
  {
    name: 'tldraw',
    url: 'https://www.tldraw.com/',
    category: 'apps',
    description:
      'An infinite canvas that feels physical — a benchmark for thoughtful interaction design.',
  },
  {
    name: 'Rentry',
    url: 'https://rentry.co/',
    category: 'apps',
    description: 'Markdown pastes with short links, no account required, in and out in seconds.',
  },
  {
    name: 'Squoosh',
    url: 'https://squoosh.app/',
    category: 'apps',
    description:
      'Drag, compare, download: a single-purpose image compressor that respects your time.',
  },
  {
    name: 'DevDocs',
    url: 'https://devdocs.io/',
    category: 'apps',
    description:
      'Hundreds of API references in one fast, searchable, offline-capable interface.',
  },
  {
    name: 'Are.na',
    url: 'https://www.are.na/',
    category: 'apps',
    description:
      'A calm, ad-free place to collect and connect ideas, with an interface that stays out of the way.',
  },
  {
    name: 'terminal.shop',
    url: 'https://www.terminal.shop/',
    category: 'apps',
    description:
      'Order coffee from your terminal — or a sparing web front. A joke executed with real polish.',
  },

  // ── Small web ───────────────────────────────────────────────────────────
  {
    name: '1kB Club',
    url: 'https://1kb.club/',
    category: 'small-web',
    description: 'A leaderboard for pages whose entire weight fits in a single kilobyte.',
  },
  {
    name: '10KB Club',
    url: 'https://10kb.club/',
    category: 'small-web',
    description: 'A directory of sites that keep their whole page under ten kilobytes.',
  },
  {
    name: '512KB Club',
    url: 'https://512kb.club/',
    category: 'small-web',
    description: 'A tiered club for sites that stay well under a megabyte.',
  },
  {
    name: 'No-JS Club',
    url: 'https://no-js.club/',
    category: 'small-web',
    description: 'A directory of sites that work perfectly without JavaScript.',
  },
  {
    name: 'Wiby',
    url: 'https://wiby.me/',
    category: 'small-web',
    description:
      "A search engine for the lightweight, old-school web, with a 'surprise me' button.",
  },
  {
    name: 'Marginalia Search',
    url: 'https://marginalia-search.com/',
    category: 'small-web',
    description:
      'An independent search engine that favours plain, text-heavy, non-commercial pages.',
  },
  {
    name: 'Personalsit.es',
    url: 'https://personalsit.es/',
    category: 'small-web',
    description: 'A curated directory of personal websites, wrapped in a very clean interface.',
  },
  {
    name: 'Brutalist Websites',
    url: 'https://brutalistwebsites.com/',
    category: 'small-web',
    description: 'A gallery celebrating raw, unpolished, and intentionally ugly design.',
  },
  {
    name: 'Motherfucking Website',
    url: 'https://motherfuckingwebsite.com/',
    category: 'small-web',
    description:
      'The classic rant against bloated sites: a handful of CSS rules, and perfectly readable text.',
  },
];

export interface SiteWithIndex extends Site {
  /** Global, one-based position in the catalogue. */
  index: number;
  /** Hostname without a leading "www.". */
  host: string;
}

export const sites: SiteWithIndex[] = siteList.map((site, i) => ({
  ...site,
  index: i + 1,
  host: new URL(site.url).host.replace(/^www\./, ''),
}));

const categoryMap = new Map(categories.map((category) => [category.id, category]));

export function categoryName(id: CategoryId): string {
  return categoryMap.get(id)?.name ?? id;
}

export function sitesIn(category: CategoryId): SiteWithIndex[] {
  return sites.filter((site) => site.category === category);
}

export function featuredSites(): SiteWithIndex[] {
  return sites.filter((site) => site.featured);
}
