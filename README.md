# FORMA

A single-page landing site for FORMA, a boutique web design studio. Static HTML/CSS/JS, no build step, no dependencies.

## Run it

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- RTL Hebrew layout, `IBM Plex Sans Hebrew` from Google Fonts.
- Palette restricted to white / black / deep navy, with a restrained Liquid Glass treatment on the nav, services list, process panel, and final CTA.
- Respects `prefers-color-scheme` and `prefers-reduced-motion`.
