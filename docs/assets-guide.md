# Assets guide and 360 container

## Location and naming
- Base folder: `frontend/public/assets/productos/`.
- Subfolders: `ropa/` and `zapatos/` for product imagery, plus `zapatos/360/` for the hero asset.
- Naming convention: `{category}-{slug}-{color}-{view}.webp|svg`. Prefer lowercase, ASCII, and hyphenated names.
- If you add a new asset, document its type/size in this file and add alt text in `frontend/lib/shop/data.ts`.

## 360 hero container
- Layout lives in `frontend/components/home/hero-360.tsx`; content is rendered by `Hero360Video`.
- Wrapper constraints: max width 320px (mobile), 480px (small), 560px (medium), 720px (large). Aspect ratio is 1:1 on mobile and 4:3 from the `sm` breakpoint up.
- Default asset: `/assets/productos/zapatos/360/Animacion_D_de_Bota.mp4` (muted, loop, autoplay).
- To replace the asset:
  1. Drop the optimized MP4/WEBM/GLB in `frontend/public/assets/productos/zapatos/360/` (keep it under ~4 MB).
  2. Update the default `src` in `Hero360Video` or pass a `src` prop from `Hero360` if you need variants.
  3. Keep `playsInline` + `muted` for iOS autoplay. Do not change the outer padding or border-radius so the container stays centered.
- If you swap to a WebGL/GLB viewer, mount your canvas inside the existing wrapper to preserve the aspect ratio and rounded corners.

## Product imagery
- Catalog shots: 1600x1600 for apparel, 1600x900 for footwear, exported as `.webp` with visual compression.
- Provide descriptive `alt` text in `frontend/lib/shop/data.ts`; the UI shows a text fallback when no image is present.
- Align filenames and color names with `availableColors` to keep filters consistent.

## Data housekeeping
- Dataset is defined in `frontend/lib/shop/data.ts` and drives the catalog, search, sitemap, and SEO metadata.
- When adding new products or categories, update the dataset first, then drop the corresponding files under `public/assets/productos/`.
