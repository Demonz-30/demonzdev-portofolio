# Media Assets

This directory contains the local media used by the DEMONZDEV portfolio. All files are served statically from `public/` and referenced through `assetPath()` in `src/data/*` and page components.

## Canonical Structure

- `assets/photography/gallery/*.webp` — 29 curated editorial photographs: works #01–#15 plus 14 MINSOC (29/11/26) and IRONAYAN/Masjid Arroyan community photographs (#34–#47) imported from the verified Drive folders and converted to optimized WebP. Source Google Drive masters were not modified.
- `assets/photography/Creative/fotografi/*.webp` — WebP files used by photography works #16–#33 (including 6 authentic Demonz Coffee originals imported from Google Drive `FOTOGRAFI /demonzcoffe` to replace duplicated images). Spaces in legacy filenames must be written as `%20` in URL paths.
- `assets/photography/Creative/videography/` — full MP4/WebM videos and posters for `/creative/videography` works #02–#04.
- `assets/photography/Creative/video grafi/` — legacy folder name retained for the full `videpgrafi.mp4` reel and its poster. The 5-second `videpgrafi-teaser.*` files are preview-only and are not wired as the full reel source.
- `assets/photography/Creative/creative code/` — legacy Creative Code MP4 recordings and poster images, retained on disk after the category was retired from the public Creative directory (experiments content remains at `/experiments`).
- `assets/photography/Creative/graphic-design/` — WebP exports used by `/creative/graphic-design`.
- `assets/photography/Creative/vibe-coding/` — 16 WebP field photographs and 5 screen-recording clips (+ posters) imported from Google Drive `FOTOGRAFI /vibe coding ` for `/creative/vibe-coding`. Large clips were transcoded to H.264/AAC for web delivery.
- `assets/projects/` — project covers, logos, and UI previews referenced by `src/data/projects.ts` and `/cv`.
- `assets/media/` — portrait imagery for About/Hero slots (`portrait-main.webp` is the referenced file).
- `assets/brand/` — official DEMONZ brand assets (`demonz-logo.jpg`, `demonz-logo-purple-transparent.webp` used by navigation/preloader/mobile hero, plus legacy `demonz-logo-animated.webp` and `demonz-logo-poster.webp` retained but no longer rendered).
- `assets/certificates/` — verified certificate images. Only `certificate-01.webp` exists and is rendered; unverified placeholder cards were removed from the Certificates UI until authentic assets are provided.
- `cv/` — CV preview images and the exported 3-page `DEMONZDEV_CV_V4.pdf` (multi-page layout; legacy filename retained for stable links).

## Important Rules

- Keep `assets/photography/Creative/fotografi/` and `public/` asset files intact; do not delete or rewrite original media as part of data fixes.
- Preserve native aspect ratios: `width`, `height`, `aspectRatio`, and `technicalDetails` in `src/data/creative.ts` must match the actual file dimensions.
- Do not use AI-generated generic portraits or substitute unrelated photos for missing originals.
- Duplicate/orphan assets and blocked content-integrity pairs are documented in `_staging/fullstack_remediation_report.md`. Do not add project entries for unverified Gizvana or Jadwalku assets.

## Known Orphan / Unused Assets (preserved, not deleted)

- Alternative AVIF/JPG/JPEG variants in `assets/photography/Creative/fotografi/` (WebP is the referenced format).
- Unused teasers: `ai-restoration-teaser.*`, `munzalan-teaser.*`, `oriflakes-teaser.*`, `videpgrafi-teaser.*`, `test-vp8.webm`, `creative-code-teaser.webm`, `videpgrafi-poster.jpg`.
- Unused photography variants: `creative-code.avif/.webp`, `creative-multimedia.jpg/.avif`, `demonz-coffee.webp`, `assets/media/portrait-main.jpg`.
- Unused graphic-design masters (`*.png`, `umbul-umbul-paskas-varian-d.jpg`, `paskas-brand-guide-spread-01..04.webp`).
- Orphan project assets without project entries: `gizvana-1.jpg`, `gizvana-2.jpg`, `jadwalku-dashboard.jpeg`, `logo-jadwalku.jpeg`.
- Unrendered project logos: `kitchen-ledger-logo.svg`, `signallens-logo.svg`, `demonz-coffee-logo.png`, `paskas-logo.png`.
- `assets/videos/demonz-logo.mp4/.webm` (legacy unused logo animation assets; Navigation now uses the static transparent purple mark).
- `public/references/contact-dock-reference.png` (design reference only).
