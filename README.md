# Personal CV Website

Personal CV website built with HTML, TailwindCSS (CDN) and vanilla JS, hosted on GitHub Pages.

## Content

All CV content (profile, skills, experience, courses) lives in `cv-data.js`.
The website and the downloadable CVs are generated from it. Vietnamese text lives in `cv-data.vi.js`
(anything missing there falls back to the English text).

## Rebuild the downloadable CV

```bash
npm install
npm run build:cv
```

This writes `DoVanHuy-CV.docx/.pdf` (English) and `DoVanHuy-CV-vi.docx/.pdf` (Vietnamese) in `assets/cv/`
(2-page CVs; the PDF needs Edge or Chrome installed, or set `CHROME_PATH`).
Commit the generated files so the Download CV button works on GitHub Pages.

## Visit Website

[https://dovanhuy2298.github.io](https://dovanhuy2298.github.io)
