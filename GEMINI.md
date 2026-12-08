# Golden Steel Co. Project Guide

This is a zero-dependency static website for **Golden Steel Co.** (Faridabad, Haryana).

## Architecture
- `build.mjs`: Node ES module that generates all HTML pages (`index.html`, `products.html`, `hr-coils.html`, `sheets.html`, `plates.html`, `ctl-sheets.html`) and `assets/mark.svg` into `dist/`.
- `dist/styles.css` and `dist/site.js`: Hand-maintained stylesheet and client script (mobile navigation drawer + hero slideshow controls). Do not overwrite `dist/` wholesale without preserving `styles.css`, `site.js`, fonts, and `.webp` images in `dist/assets/`.
- `serve.mjs`: Local Node static HTTP server serving `dist/` (supports `--watch` to rebuild automatically when `build.mjs` changes).

## Commands
- `npm run build` — Run `node build.mjs` to regenerate HTML pages and `dist/assets/mark.svg`.
- `npm start` — Serve `dist/` at `http://127.0.0.1:4173/`.
- `npm run dev` — Build `dist/`, watch `build.mjs` for edits, and serve `dist/` at `http://127.0.0.1:4173/`.

## Git & Deployment Workflow
- Remote repository: `https://github.com/Gauri-gupta-18/GoldenSteelCo.git` (`origin`, branch `main`).
- From now on, always commit and push necessary changes to `origin main` after completing and verifying changes.
