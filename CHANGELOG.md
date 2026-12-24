# Changelog

All notable changes to this theme are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the theme uses
[semantic versioning](https://semver.org).

## [1.0.2] - 2026-12-24

### Fixed

- `/about` has its social image. `npm run art` draws `public/art/about.png` next
  to the picture on the page.

## [1.0.1] - 2026-12-24

### Added

- `AGENTS.md`: short instructions for AI coding assistants, with `CLAUDE.md` and
  `GEMINI.md` pointing to it, and a starter prompt in the README.

## [1.0.0] - 2026-12-21

First public release.

### Added

- Japanese interface and six sample posts by a fictional fashion designer.
- A reading-first post page: title, date and author, coloured tags, the body,
  a subscribe box. Headings get "#" links, `[目次]` turns into a contents
  list, and an image with a title becomes a numbered figure ("図 1").
- Light and dark modes (生成り paper, 夜 indigo night) with a switch that
  remembers the choice and falls back to the system setting without
  JavaScript.
- Tag filter on `/blog` and a page per tag, built from `src/data/tags.ts`.
- `npm run art`: a generator for the mesh-gradient covers, figures and social
  images, seeded from each name so a re-run gives the same pictures.
- RSS, sitemap, generated `robots.txt`, Open Graph and JSON-LD
  (Person, WebSite, BlogPosting).
- Plausible, Umami and GA4 adapters that stay silent until given an id.
