# Kinu

A free Astro blog theme in Japanese, for a designer's notebook: one column,
a post page built for long reading, and quiet mesh-gradient art generated for
every post.

The demo is the studio diary of a fictional fashion designer in Tokyo. Every
word of the interface is Japanese; the code, comments and this README are in
English.

## At a glance

- **Astro 7**, plain CSS in one file, no UI framework, no client hydration.
  The only JavaScript on the page is the light/dark switch and the demo
  subscribe form.
- **The post page**: title, `date • author`, coloured tags, the body, a
  subscribe box. Headings get a `#` link on hover. Write `[目次]` on its own
  line and it becomes a contents list of the post's sections. An image with a
  title becomes a numbered figure: 図 1, 図 2…
- **Japanese typography**: Zen Kaku Gothic New for text, Shippori Mincho for
  headings, `line-break: strict`, titles broken between phrases
  (`word-break: auto-phrase`), 傍点 for emphasis, a vertical verse in the
  footer.
- **Traditional colours**: 生成り paper, 墨 ink, 藍 links and rule, a 紅 seal
  next to the title; tags in 藍, 浅葱, 山吹, 若竹, 藤, 柿, 桜 and 紅. Dark mode
  is a deep indigo night.
- **Generated art**: `npm run art` draws each post's cover, two studies and a
  social image from a palette and a motif (shibori, seigaiha, ensō, a kimono
  cutting diagram, warp threads, a seam). Same name, same picture.
- **SEO**: canonical URLs, Open Graph and Twitter cards, JSON-LD (Person,
  WebSite, BlogPosting), sitemap, RSS, a `robots.txt` that follows the domain.
- `astro check` clean, every page readable with JavaScript off.

## Contents

- [Set up with an AI assistant](#set-up-with-an-ai-assistant)
- [Quick start](#quick-start)
- [Pages](#pages)
- [Project layout](#project-layout)
- [The config file](#the-config-file)
- [Writing posts](#writing-posts)
- [Tags](#tags)
- [Interface text](#interface-text)
- [Changing the look](#changing-the-look)
- [Generated art](#generated-art)
- [The subscribe form](#the-subscribe-form)
- [SEO and analytics](#seo-and-analytics)
- [Deploying](#deploying)
- [Accessibility](#accessibility)
- [Licence](#licence)

## Set up with an AI assistant

The theme is ready for AI coding tools. `AGENTS.md` tells the assistant what
lives where, how to do the common jobs and what must not break. Codex, Cursor,
GitHub Copilot and most other tools read it by themselves; `CLAUDE.md` and
`GEMINI.md` point Claude Code and Gemini CLI to the same file.

Open this folder in your tool and paste:

```text
This folder is the Kinu Astro theme. Read AGENTS.md first. Then ask me, in one message, for everything you need to turn the demo into my site. When I answer, replace the demo texts, colours, contacts and images, following the rules in AGENTS.md. Do not invent facts, prices or reviews. Finish with the check and build commands and list what is still a placeholder.
```

Using a chat without access to files? Attach `AGENTS.md` and
`src/site.config.ts`, then ask for the edits one file at a time.

## Quick start

Node 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
npm run check      # types and templates
npm run art        # redraw the pictures in public/art/
```

Bun and pnpm work the same way (`bun install`, `bun run dev`).

Before you launch, change at least:

1. `src/site.config.ts`: name, author, `url`, email, SEO lines, socials.
2. `src/content/posts/`: delete the sample posts, write your own.
3. `src/content/pages/about.md`: who you are.
4. `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og.png`.

## Pages

| Route | What it is |
| --- | --- |
| `/` | A picture band and the newest posts, title and date only |
| `/blog` | Every post with an excerpt and tags, plus the tag filter |
| `/blog/[slug]` | The post page |
| `/tags/[tag]` | Posts with one tag, same list as `/blog` |
| `/about` | A page written in `src/content/pages/about.md` |
| `/newsletter` | The subscribe box on its own |
| `/rss.xml` | The feed |
| `/404` | Not found |

## Project layout

```
kinu/
├── astro.config.ts         # site URL, MDX, sitemap, the markdown plugin
├── public/
│   ├── art/                # generated pictures (npm run art)
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── og.png              # default social image, 1200×630
├── scripts/
│   └── art.mjs             # the picture generator
└── src/
    ├── site.config.ts      # everything you are likely to change
    ├── content.config.ts   # the shape of posts and pages
    ├── content/
    │   ├── posts/          # one .md or .mdx file per post
    │   └── pages/          # about.md
    ├── data/
    │   ├── tags.ts         # tag keys, labels and colours
    │   └── ui.ts           # every interface string
    ├── lib/
    │   ├── content.ts      # sorting, dates, excerpts, URLs
    │   └── rehype-kinu.ts  # anchors, contents list, figures
    ├── layouts/Base.astro  # <head>, header, footer
    ├── components/         # Header, Footer, PostList, Tags, Newsletter, Seo…
    ├── pages/              # the routes above
    └── styles/global.css   # the whole stylesheet
```

## The config file

`src/site.config.ts` is read at build time only. Its fields:

| Field | Meaning |
| --- | --- |
| `name` | Title in the header, `og:site_name` |
| `seal` | One character in the red seal before the title |
| `author` | Byline on every post, the feed and JSON-LD |
| `email` | Contact in JSON-LD |
| `url` | Production origin, no trailing slash. `SITE_URL` overrides it |
| `lang`, `locale`, `dateLocale` | `<html lang>`, `og:locale`, date format |
| `seo.title` | The home page title as is |
| `seo.titleTemplate` | Other pages: `%s` is the page title |
| `seo.description` | Default meta description |
| `seo.ogImage`, `seo.ogImageAlt` | Default social image |
| `seo.twitterSite` | `@handle`, or `""` to omit |
| `seo.robots` | `"index, follow"`; `noindex` also closes `robots.txt` |
| `seo.verification` | Search console codes |
| `themeStorageKey` | Where the light/dark choice is saved |
| `nav` | Header links |
| `footer.about` | First footer column |
| `footer.verse` | Vertical text in the third column; `\n` starts a new column |
| `socials` | Footer links; `icon` is `instagram`, `x` or `rss` |
| `forms.newsletter` | Where the subscribe form posts |
| `analytics` | Plausible, Umami, GA4 |
| `blog.homeCount` | Posts on the home page |
| `blog.excerptLength` | Characters in a list excerpt |
| `blog.newsletterUnderPosts` | Subscribe box under each post |
| `blog.rssLimit` | Items in the feed |

## Writing posts

A post is a file in `src/content/posts/`. The file name is the URL:
`ai-to-jikan.md` → `/blog/ai-to-jikan`. Romaji or English names keep URLs
readable when shared.

```markdown
---
title: 藍と時間 ── 甕の機嫌をうかがう三週間
description: One or two sentences for search results and the feed.
date: 2026-12-14
updated: 2026-12-20          # optional, shown next to the date
tags: [dye, atelier]         # keys from src/data/tags.ts
ogImage: /art/og/ai-to-jikan.png   # optional
draft: false                 # true: visible in dev, absent from the build
---

The first paragraph is also the excerpt on /blog.

![alt text](/art/ai-to-jikan.webp "This becomes the caption: 図 1")

[目次]

## A section

Text…
```

What the page does with the body (`src/lib/rehype-kinu.ts`):

- **Anchors.** Every `##`–`######` heading gets an id made from its text
  (Japanese kept as is) and a `#` link that appears on hover.
- **Contents.** A paragraph that is exactly `[目次]` becomes a heading
  "目次" and a list of links to the post's `##` sections. Leave it out and
  there is no list.
- **Figures.** An image alone in its paragraph with a title in quotes becomes
  a `<figure>` with a caption numbered 図 1, 図 2… An image without a title
  stays a plain image.
- **Sizes.** PNG and WebP files under `public/` get `width` and `height`, so
  the text does not jump while they load. The first picture loads at once,
  the rest lazily.

Markdown also gives you tables (they scroll sideways on phones), block
quotes, ordered and unordered lists, `---` rules and code blocks highlighted
with Shiki. `*emphasis*` is drawn with 傍点 dots above the characters instead
of italics, which Japanese does not have.

MDX works too: name the file `.mdx` to import components.

## Tags

`src/data/tags.ts` lists every tag:

```ts
export const tags = {
	dye: { label: "染め", color: "ai" },
	pattern: { label: "文様", color: "asagi" },
	…
};
```

The key goes in a post's `tags:` and in the URL (`/tags/dye`), the label is
shown. A post with a tag that is not here fails the build with its file name.
Each tag gets a filter button on `/blog` and its own page.

`color` is one of `ai`, `beni`, `asagi`, `yamabuki`, `wakatake`, `fuji`,
`kaki`, `sakura`. Each is a background/ink pair in `global.css`, tuned for
contrast in both modes.

## Interface text

Every string the reader sees outside your posts is in `src/data/ui.ts`:
navigation labels, the list headings, the subscribe box, the 404 page. The
`.astro` files contain none. To make an English or bilingual version, edit
this file, `lang`/`locale`/`dateLocale` in the config, and the caption prefix
`"図 "` in `global.css` (`.caption::before`).

## Changing the look

All colours are CSS custom properties at the top of `src/styles/global.css`:
one block for light, one for dark, and the same dark values repeated for
readers whose system is dark and who have JavaScript off. Change them there,
not in the rules below.

| Token | Light | Used for |
| --- | --- | --- |
| `--paper` | 生成り `#fbf8f1` | background |
| `--ink` | 墨 `#1f1d1a` | body text |
| `--title` | `#3a3632` | headings, active filter, button |
| `--muted`, `--faint` | | excerpts, dates, footer |
| `--accent` | 藍 `#2b4c7e` | links, focus ring |
| `--rule` | 藍 | the 5px line on top of the header |
| `--seal` | 紅 `#b5382c` | the seal, current page underline |
| `--box` | | subscribe box |

Fonts are installed from npm (`@fontsource/zen-kaku-gothic-new`,
`@fontsource/shippori-mincho`) and imported in `src/layouts/Base.astro`.
Fontsource splits Japanese fonts into many small files by character range, so
a page downloads only the characters it uses. To swap a font, change the
import and `--sans` / `--serif` in `global.css`.

Measurements follow a classic single-column blog: an 800px wrapper with 30px
gutters (15px under 800px), a 42px post title (32px on phones), 32px
section headings, 15px vertical rhythm. The body line height is 1.85, which
Japanese needs more than Latin text does.

## Generated art

`scripts/art.mjs` draws every picture in `public/art/` and `public/og.png`
with [sharp](https://sharp.pixelplumbing.com) (a dev dependency): a soft mesh
gradient of blurred colour fields, a thin motif on top, and fine grain so it
reads like dyed cloth.

Each entry in its `ART` list makes, for a post:

- `art/<name>.webp`, 1600×900, the cover you place at the top of the post;
- `art/<name>-1.webp` and `art/<name>-2.webp`, 1600×1000, two studies;
- `art/og/<name>.png`, 1200×630, the social image.

An entry with a `size` makes a single picture instead (`home`, `about`,
`og`). Colours are names from its `PALETTE`; motifs are `shibori`,
`pattern`, `waves`, `enso`, `warp`, `seam` and `seal`.

The random numbers are seeded from the name, so `npm run art` gives the same
files every time. Rename an entry to get a different composition.

Prefer your own photographs? Put them in `public/` and point the markdown at
them; nothing depends on the generated files except the paths in the sample
posts.

## The subscribe form

`src/components/Newsletter.astro`, under every post and on `/newsletter`.
Set `site.forms.newsletter.action` to your provider's form endpoint
(Buttondown, Kit, Formspree, your own) and `emailField` to the field name it
expects. While `action` is empty the form is in demo mode: it shows the
thank-you line without sending anything, and a note says so.

A hidden `website` field catches bots; have your endpoint drop submissions
where it is filled.

## SEO and analytics

`src/components/Seo.astro` writes the title, description, canonical URL,
Open Graph, Twitter card and JSON-LD for every page. Posts add
`BlogPosting` with dates, author and keywords from the tags. The sitemap
skips `/404`. `robots.txt` is generated so its sitemap line always matches
the domain you built for.

Analytics are off until you fill an id in `site.analytics`: Plausible
(`plausibleDomain`), Umami (`umamiId`) or Google Analytics 4 (`gaId`).

## Deploying

The build is static: deploy `dist/` anywhere.

- **Cloudflare Pages / Netlify / Vercel**: build command `npm run build`,
  output `dist`, and set `SITE_URL` to your domain in the project's
  environment variables.
- Links have no trailing slash (`/blog/ai-to-jikan`). Hosts that serve
  `index.html` for a directory handle this without configuration.

## Accessibility

- A skip link, visible focus rings, `aria-current` on the current page and
  filter, one `<h1>` per page.
- The phone menu is a checkbox and a label: it opens without JavaScript.
- Colours meet 4.5:1 for text in both modes, tags included.
- Heading anchors have a label naming their section; on touch screens they
  stay faintly visible since there is no hover.
- `prefers-reduced-motion` turns off the few transitions there are.

## Licence

MIT, see `LICENSE.md`. The sample texts, the designer and the pictures are
placeholders: replace them with your own.
