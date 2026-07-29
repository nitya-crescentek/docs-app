# CodeSocials Docs

Documentation platform for CodeSocials products — WordPress plugins, web apps and websites.
Articles are MDX files on disk; navigation, category pages, search, prev/next links, the
sitemap and meta tags are all derived from them.

Built on Next.js 16 (App Router, Turbopack) + Tailwind CSS v4.

## Getting started

```bash
npm run dev     # http://localhost:3000
npm run build   # production build (drops drafts)
npm start       # serve the production build
npm run lint
```

## Writing content

Create an `.mdx` file inside the folder for its category:

```
content/
├── categories.ts                 # category list, descriptions, icons, order
├── getting-started/
│   ├── welcome.mdx               →  /docs/getting-started/welcome
│   └── writing-a-new-doc.mdx
├── wordpress-plugins/
├── web-apps/
└── websites/
```

The folder is the category segment, the file name is the URL slug. Start each file with
frontmatter:

```yaml
---
title: Installing a CodeSocials plugin
description: Upload, activate and license any of our WordPress plugins.
type: tutorial          # tutorial | guide | reference | changelog
product: Share Buttons  # optional label
order: 1                # position within the category
tags: [installation, wordpress]
date: 2026-07-20
updated: 2026-07-28
draft: false            # true = hidden everywhere (see Drafts below)
---
```

YAML needs a space after each colon — `draft: true`, not `draft:true`. A malformed key stops
the build with an error naming the file.

Only `title` and `description` matter; everything else has a default. **The full authoring
reference lives at `/docs/getting-started/writing-a-new-doc`** — it covers callouts, code block
titles, line highlighting and adding a new category.

To add a category, create `content/<slug>/` and register it in `content/categories.ts`.

### Drafts

`draft: true` hides an article completely — no page, card, sidebar entry, search result or
sitemap line — in development as well as production, so local matches live. To preview drafts
while writing, set `SHOW_DRAFTS=1` in `.env.local` (or for one run). It is ignored during
`next build`, so a draft can never reach the live site.

### Media

Files go in `public/`; reference them with a path starting from `/`. Markdown images are
converted to `next/image` with dimensions read from disk at build time, so nothing shifts as
the page loads:

```md
![Settings screen](/images/demo/plugin-dashboard.png "Optional caption")
```

Also available in every article without an import: `<Figure>` (captions, unframed diagrams),
`<Video>` (self-hosted, poster, GIF-style autoplay loops), `<YouTube>` and `<Embed>` (Vimeo,
Loom, CodeSandbox). Worked examples of all of them: `/docs/getting-started/images-and-video`.

## How it fits together

| Path | Role |
| --- | --- |
| `content/` | All articles, plus the category registry |
| `lib/docs.ts` | Server-side content loader — reads frontmatter, builds the index, extracts headings |
| `lib/media.ts` | Reads intrinsic image sizes from `public/` at build time |
| `components/mdx/` | Media components available inside articles |
| `lib/doc-types.ts` | Shared types/constants, safe to import from client components |
| `lib/site.ts` | Site name, URL, nav and footer links |
| `mdx-components.tsx` | Global MDX element mapping + components available in every article |
| `app/globals.css` | Brand tokens (`@theme`) and article typography (`.prose`) |
| `components/` | Header, footer, sidebar, table of contents, search/filter browser |

Every route is statically prerendered at build time.

### Theming

Brand colours, fonts and shadows are CSS custom properties in the `@theme` block at the top of
`app/globals.css`. Change them there and the whole site follows — the coral/amber palette
mirrors [codesocials.com](https://codesocials.com).

### Search

`/docs` searches titles, descriptions, products, tags and section headings client-side over the
prebuilt metadata index (`components/docs-browser.tsx`). That component is the seam for a
fuzzy or full-text search later.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical tags, Open Graph URLs, the
sitemap and `robots.txt` resolve correctly:

```bash
NEXT_PUBLIC_SITE_URL=https://docs.codesocials.com
```
