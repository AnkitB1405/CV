# Resume source

`Ankit_Bembalgi.pdf` in `public/` is generated from `index.html` — there was no
source file before, so any edit meant rebuilding the PDF by hand.

Typography matches the site: Bricolage Grotesque / Hanken Grotesk / Spline Sans
Mono, pulled from Google Fonts at render time (so the render needs network).

## Rebuild

```bash
chrome --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=../public/Ankit_Bembalgi.pdf \
  --virtual-time-budget=6000 index.html
```

Any Chrome/Chromium works; the one used here was puppeteer's cached build at
`~/.cache/puppeteer/chrome-headless-shell/*/chrome-headless-shell-linux64/`.

**It must stay one page.** Check with `pdfinfo out.pdf | grep Pages` after any
edit — the layout is tuned to fill A4 almost exactly, so adding a bullet will
push it over.
