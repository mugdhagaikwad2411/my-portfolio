# Next.js Migration Report

## Source Audit

- Original project was a static portfolio folder with one `index.html` file and image assets.
- No framework files existed before migration: no `package.json`, no build scripts, no route structure, no dependency lockfile.
- The original HTML contained three concerns in one file:
  - document metadata and Google Font links
  - all CSS inside one `<style>` block
  - all page behavior inside one `<script>` block
- The original hero image referenced `photo.jpg`, but the provided asset was named `photo.jpg.jpeg`. A `photo.jpg` compatibility alias was added so the original reference and the migrated app both resolve.

## Migration Structure

- Added a Next.js App Router application:
  - `app/layout.jsx`
  - `app/page.jsx`
  - `app/globals.css`
  - `next.config.mjs`
  - `package.json`
  - `package-lock.json`
  - `.gitignore`
- Copied static assets into `public/` so Next can serve them from the site root.
- Kept the original `index.html` in place as a source/reference file.

## Code Conversion

- Extracted the original inline CSS into `app/globals.css`.
- Converted the static HTML body into React JSX in `app/page.jsx`.
- Replaced the original imperative DOM script with React state and effects:
  - scroll reveal uses `IntersectionObserver`
  - case-study overlay uses React state
  - Escape key closes the case-study overlay
  - body scroll locks while the overlay is open
  - copy-email button uses Clipboard API with a textarea fallback
  - duplicated marquee cards are rendered through React instead of mutating `innerHTML`
- Preserved original DOM contracts used by the static script:
  - `id="nightTrack"`
  - `id="copyEmail"`
  - `id="copyNote"`
  - `id="caseOverlay"`
  - `data-case="case-1"` through `data-case="case-4"`
  - `data-close` on all case-study close buttons
- Restored original case-study content order:
  - impact metric rows render before the impact paragraph, matching `index.html`.
- Matched the original document title:
  - `Mugdha Gaikwad — Product Manager`

## Assets

The following assets are now available in `public/`:

- `art1.jpeg`
- `art2.jpeg`
- `art3.jpeg`
- `art4.jpeg`
- `graduation.jpeg`
- `iitb-logo.png`
- `kd-photobooth.jpeg`
- `kd-team.jpeg`
- `kd-team1.jpeg`
- `kd.jpeg`
- `photo.jpg`
- `photo.jpg.jpeg`
- `rd-logo.png`
- `supra-logo.png`

The original folder now also has `photo.jpg` as a compatibility copy for `index.html`.

## Dev Server Config

- Added `allowedDevOrigins: ["192.168.1.33"]` to `next.config.mjs`.
- This addresses the Next.js warning that blocked dev resources when opening the LAN URL `http://192.168.1.33:3000`.
- Restart `npm run dev` after this config change so the running dev server picks it up.

## Verification Performed

- `npm run build` passes on Next.js `16.2.10`.
- Generated Next HTML contains the original IDs/data attributes listed above.
- Generated Next HTML contains all original visible text chunks from `index.html`.
- All original local asset references exist at the project root and in `public/`.
- Generated case-study impact sections were checked to confirm metric rows render before paragraphs.

## Known Remaining Content Placeholders

These existed in the original source and were intentionally preserved:

- testimonial quote placeholders
- resume link placeholder
- LoR link placeholder
- product mockup placeholders
- scrapbook image placeholders
