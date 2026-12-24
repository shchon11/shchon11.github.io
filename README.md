# Seonghyun Chon

Personal research portfolio and curriculum vitae: **https://shchon11.github.io/**

A responsive, English/Korean static site with selected research, competition experience, education, and a downloadable two-page CV. Built with semantic HTML, CSS, and plain JavaScript. No package installation or build step is required.

## Preview

From this repository:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. GitHub Pages publishes the root of `main`; `.nojekyll` keeps the files static.

## Update

- Content: `index.html`. English and Korean sit next to each other (`class="en"` / `class="ko"`).
- Styles: `style.css`. Language toggle: `script.js`.
- Project thumbnails (480x320): `assets/thumbs/`.
- Downloadable CV: replace `assets/Seonghyun-Chon-CV.pdf`.

## Content and assets

See [CONTENT_SOURCES.md](CONTENT_SOURCES.md) for factual scope and public project sources. Project demonstrations are labeled as simulation where applicable.

Manrope and Space Grotesk are distributed under the SIL Open Font License; copies are included in `assets/`. The CV uses Lato.
