# Mythology Sources (mythologysources.com)

Sister site of Bible Sources (biblestruth.com) and Quran Sources (quransources.com): the world's mythologies in their oldest documents, with dates, find-spots, historical setting, what academic scholars say, and rated parallels with the Bible and the Qur'an.

- `data.js` — all content (traditions, documents, parallels, scholars). Add entries here.
- `template.html` — the page; `python build.py` writes `site/index.html`.
- Myths are browsed by letter and by source, 48 to a page (`views.myths` in `template.html`, routes like `#myths-norse~l~b~2`). Titles file under the first real word, skipping The/A/An. `pages.js` makes the same letter pages for plain web pages; those carry noindex on purpose and stay out of the sitemap.
- `site/index.html` must stay small: Google reads only the first 2 MB of a page. The content is loaded from `site/data.js` (generated), and `pages.js` writes a plain home page into `index.html`. `build.py` stops if the page grows past 1.5 MB.
- Pushing to `main` deploys with GitHub Pages (Actions).
- `site/CNAME` holds the custom domain. DNS: four A records for `@` (185.199.108.153, .109.153, .110.153, .111.153) and a CNAME `www` → `croberts203.github.io`.

## Search pages

The app is one page, so search engines saw only one address. `pages.js` (run by `build.py`, so on every deploy) writes plain pages for each mythology, document, parallel, deep dive and blog post, plus `site/sitemap.xml`. They are generated and git-ignored: never edit or commit them. A document gets its own page only when it has enough on it (`hasPage` in `pages.js`).

## Gods, full stories, reading paths and fast loading (Dec 31, 2026)
- `data/figures.js`: gods and heroes (`MS.figures`), their pictures (`MS.figPics`), books, and reading paths (`MS.paths`). App: `#gods`, `#god-zeus`, `#path`, `#path-norse-7-days`. Plain pages: `/god/zeus/`, `/path/...`. `node check.js` checks every link.
- Full stories are deep dives: `data/feature-<id>.js`. A picture goes in `MS.figPics["story-<id>"]`.
- `split.js` (run by `build.py`) writes a small `site/data.js` and one file per mythology in `site/d/`. In `template.html`, `needs(view, arg)` says which files a screen needs; a new screen that shows myths or document text must be added there.
- Myth of the day: `split.js` picks 366 short myths suitable for all readers.
