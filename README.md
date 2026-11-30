# American Moral Stories for Kids

A mobile PWA with **20 original American moral stories for kids**, each in
**English and Bangla**. Stories sit in a spinning 3D carousel — tap a cover
to read the story, with its moral, a discussion question, listen-aloud and
large-text options. A Story Shelf below lists all 20 stories with moral
filters and reading progress.

## Open it

Deployed with GitHub Pages from the `gh-pages` branch:

https://economics-2.github.io/american-moral-story/

Or open `index.html` in a browser. Install it from the browser menu
("Add to Home Screen") to use it as an app, including offline after the
first visit (service worker `sw.js` caches the app shell).

## Files

- `index.html` — the whole app (stories, carousel, reader)
- `manifest.webmanifest` — PWA manifest
- `sw.js` — offline service worker
- `icons/` — SVG app icons (192, 512, maskable, Apple touch)
- `logo.svg` — app logo / banner motif


## Brand assets — in folders, not on the page (v2)

The logo, icon package and banner are **not displayed on the page** any more.
They live as files in folders:

- `icons/` — PNG icon package: icon-16, 32, 72, 96, 128, 144, 152, 180
  (apple-touch-icon), 192, 512, 1024, maskable-512 — plus the original SVGs
- `logo/` — `logo.svg`, `logo.png` (2736×912 official logo),
  `master-art-1600.png` (1600×1600 master art)
- `banner/` — `banner.jpg` (2736×912 official banner),
  `banner-1200.jpg` (1200×400)

What changed on the page: the hero banner, the logo strip under the title and
the whole "PWA Brand Kit" section were removed. The app header keeps only its
small app mark, now loaded from `icons/icon-192.png`. Sharing (Open Graph /
Twitter) now uses `./banner/banner.jpg` instead of an inlined image.
`index.html` shrank from ~14 MB to ~0.5 MB because the brand images are no
longer inlined as base64.

## Uploading this version (GitHub web UI)

1. On `gh-pages`, delete the duplicate `index (11).html`.
2. Upload the new `index.html` (replaces the old one), the new `sw.js`,
   and the new `logo/` and `banner/` folders plus the new PNGs inside `icons/`.
3. Wait 1–2 minutes, then open https://economics-2.github.io/american-moral-story/
