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

This writes `DoVanHuy-CV.docx/.pdf` (English) and `DoVanHuy-CV-vi.docx/.pdf` (Vietnamese), plus the Tech Lead variants `DoVanHuy-CV-techlead` and `DoVanHuy-CV-vi-techlead`, in `assets/cv/`
(2-page CVs; the PDF needs Edge or Chrome installed, or set `CHROME_PATH`).
Commit the generated files so the Download CV button works on GitHub Pages.

## Tools

Small browser-based tools live in `tools/` (LLM token counter and RAG chunk preview, Kafka sizing
calculator, JWT decoder, bcrypt hash/verify, and `thue.html`, a Vietnam 2026 tax calculator for salary, household business and other income; rules live in `tools/thue-core.js`). They are static pages that run entirely in the browser.
The tools are fully self-contained (own CSS, Tailwind config and catalogue `tools/tools-data.js`), so changing them never affects the CV page.

## Visit Website

[https://dovanhuy2298.github.io](https://dovanhuy2298.github.io)
