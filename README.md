# Colby Okazaki — Portfolio

**Live site: [colby-okazaki.github.io/portfolio](https://colby-okazaki.github.io/portfolio/)**

My personal portfolio. A dark, single-column page that opens with my name writing itself out as a signature, over a slowly drifting constellation of points. Below it are About, Experience and Projects, with a page for each project.

## How it works

- **The signature** is SVG text in the Allura font, one `tspan` per letter. Each letter's outline is traced with a CSS `stroke-dashoffset` animation and then filled in, one after another. A click, key press or scroll skips the intro, and it doesn't play for visitors with reduced motion turned on.
- **The background** (`constellation.js`) is a canvas of points that drift slowly and are joined by thin lines when they're close. Lines also reach toward the cursor. It pauses once the first screen is scrolled away.
- **Project pages** in `projects/` give each project more detail, linked from its card. They share `projects/project.css`.
- **The resume page** (`resume.html`) shows the resume as an image, so it looks the same in every browser, with buttons to download or open the PDF.

Plain HTML, CSS and JavaScript, with no build step and no libraries. Fonts are Allura, Geist and Geist Mono from Google Fonts.

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Updating

- **Resume:** replace `resume.pdf` with the new PDF, keeping the same name. `resume.html` shows it as an image, so re-render that too (needs `poppler` and `webp` from Homebrew):

  ```bash
  pdftoppm -r 220 -png -singlefile resume.pdf /tmp/resume && cwebp -q 88 /tmp/resume.png -o images/resume.webp
  ```
- **Projects:** edit the cards in the `#projects` section of `index.html` and the matching page in `projects/`.
- **Images:** project screenshots and the Blueprint logo live in `images/`. `images/preview.jpg` is the link preview shown when the site is shared (1200 × 630).
