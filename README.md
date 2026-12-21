# Mythology Sources (mythologysources.com)

Sister site of Bible Sources (biblestruth.com) and Quran Sources (quransources.com): the world's mythologies in their oldest documents, with dates, find-spots, historical setting, what academic scholars say, and rated parallels with the Bible and the Qur'an.

- `data.js` — all content (traditions, documents, parallels, scholars). Add entries here.
- `template.html` — the page; `python build.py` writes `site/index.html`.
- Pushing to `main` deploys with GitHub Pages (Actions).
- `site/CNAME` holds the custom domain. DNS: four A records for `@` (185.199.108.153, .109.153, .110.153, .111.153) and a CNAME `www` → `croberts203.github.io`.
