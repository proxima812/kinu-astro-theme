# Kinu: instructions for AI agents

Astro 7 blog in Japanese for a designer's notebook. Static output, one plain CSS file, no Tailwind, no React or Vue. The person you are helping downloaded this free theme (MIT licence) and wants it turned into their own blog. Everything in it now (the designer, the studio, the posts) is a fictional demo.

The interface and the posts are in Japanese. Write new text in Japanese unless the owner asks for another language.

## Commands

```bash
npm install      # bun and pnpm work too; Node 22.23.4+
npm run dev      # http://localhost:4321
npm run check    # types and templates, must end with 0 errors
npm run build    # static site in dist/
npm run art      # redraws every picture in public/art/ and public/og.png
```

## Start here

1. Ask for everything you need in one message: blog name, author name, one character for the seal, email, domain, what the blog is about, a short biography, social links, the language of the site, topics for tags, form endpoint for the newsletter, and photos if they have any. Do not invent facts about the author, clients or events. If an answer is missing, leave the demo value and list it at the end.
2. Change `src/site.config.ts` first, then `src/data/`, then `src/content/`, then images in `public/`.
3. Run `npm run check` and `npm run build`.

## What to change where

| Task | File |
| --- | --- |
| Name, seal, author, email, domain | `src/site.config.ts` → `name`, `seal`, `author`, `email`, `url` |
| SEO defaults, social image | `src/site.config.ts` → `seo` |
| Header links, footer text, social links | `src/site.config.ts` → `nav`, `footer`, `socials` |
| Posts on the home page, excerpt length, feed size | `src/site.config.ts` → `blog` |
| Newsletter form, analytics | `src/site.config.ts` → `forms`, `analytics` |
| Every interface string | `src/data/ui.ts` |
| Tags and their colours | `src/data/tags.ts` |
| Posts | `src/content/posts/` |
| About page | `src/content/pages/about.md` |
| Colours, light and dark, font stacks | top of `src/styles/global.css` |
| Font files | imports in `src/layouts/Base.astro` |
| Generated pictures | `scripts/art.mjs` → `ART` |
| Favicon, touch icon, social image | `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og.png` |

## Common tasks

**Add a post.** Create `src/content/posts/<address>.md`. The file name is the URL, so use romaji or English:

```markdown
---
title: 藍と時間
description: One or two sentences for search results and the feed.
date: 2026-12-14
tags: [dye, atelier]               # keys from src/data/tags.ts
ogImage: /art/og/ai-to-jikan.png   # optional
---

The first paragraph is also the excerpt on /blog.

![alt text](/art/ai-to-jikan.webp "Caption, numbered as a figure")

[目次]

## First section
```

`[目次]` alone on a line becomes the contents list. An image alone in its paragraph with a title in quotes becomes a numbered figure.

**Add a tag.** Add a key to `src/data/tags.ts` with a `label` and a `color`: `ai`, `beni`, `asagi`, `yamabuki`, `wakatake`, `fuji`, `kaki` or `sakura`. Its filter and page appear by themselves.

**Draw art for a post.** Add an entry to `ART` in `scripts/art.mjs`, for example `{ name: '<address>', colors: ['ai', 'kinari', 'asagi'], motif: 'waves' }`, then run `npm run art`. It writes a cover, two studies and a social image. The owner's own photos in `public/` work just as well.

**Translate the site.** Edit `src/data/ui.ts`, then `lang`, `locale`, `dateLocale`, `seo`, `nav` and `footer` in `src/site.config.ts`, tag labels in `src/data/tags.ts`, the `"図 "` prefix in `src/styles/global.css` (`.caption::before`), and the link label `へのリンク` in `src/lib/rehype-kinu.ts`. The contents marker is `TOC_MARKER` in the same file: leave it, or change it there and in every post.

**Connect the newsletter.** Set `forms.newsletter.action`, and `emailField` to the field name the provider expects. While `action` is empty the form shows a thank-you line and sends nothing.

## Rules

- A tag that is not in `src/data/tags.ts` stops the build. Move the posts before you remove a tag.
- Figure numbers, heading links and the contents list are made at build time. Never write them by hand.
- `npm run art` overwrites `public/og.png` and everything listed in `ART`. Remove an entry before you replace its picture with your own.
- The home page picture is fixed: `public/art/home.webp`, 1600x560. Replace the file or edit `src/pages/index.astro`.
- If `image` in `src/content/pages/about.md` is a `.webp`, the page uses the same name with `.png` as its social image. Replacing `public/art/about.webp` means replacing `public/art/about.png` (1200x630) too.
- Colours are tokens in `src/styles/global.css`: one light block and two dark ones with the same values. Change both dark blocks together.
- `src/content.config.ts` holds the schemas. If the build complains about a field, fix the content file, not the schema.
- `site.url` has no trailing slash. The `SITE_URL` environment variable overrides it.
- Keep text out of `.astro` files. Keep focus styles, alt text and reduced motion.
- Do not add Tailwind or a UI framework.

## Replace before launch

- [ ] `hello@example.com` in `src/site.config.ts` and `src/content/pages/about.md`, and `kinu.example.com`
- [ ] Demo author, biography and all six posts
- [ ] Social handles, and links that lead to a bare domain
- [ ] The name "kinu" in `src/data/ui.ts` → `feed.title` and in `seo`
- [ ] Generated pictures the owner does not want to keep in `public/art/`
- [ ] Favicon, touch icon, `public/og.png`
- [ ] Empty newsletter endpoint

## More detail

`README.md` covers every option. Read only the section you need: "The config file", "Writing posts", "Tags", "Changing the look", "Generated art", "Deploying".
