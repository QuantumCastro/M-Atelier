# Meridian Atelier - static Next.js demo storefront

Static apparel and footwear demo built with **Next.js 14 (App Router) + Tailwind CSS + TypeScript**. The site exports to `frontend/out` (`output: "export"`), ships a 360-ready hero container, catalog search/filters, a local cart with USD/CRC totals, and a client-side checkout plus confirmation flow. Everything runs from static data in the repo; there is no backend.

## Requirements and setup
- Node.js >= 20.10 and pnpm >= 9 (`corepack enable` recommended).
- Install dependencies from the repo root: `pnpm install`.

### Key scripts (pnpm or Justfile)
| Action | Command |
| --- | --- |
| Dev server | `pnpm dev` |
| Lint | `pnpm lint` |
| Type-check | `pnpm type-check` |
| Unit tests (Vitest) | `pnpm test` |
| Format check / fix | `pnpm format` / `pnpm format:fix` |
| Build static export (`frontend/out`) | `pnpm build` |
| Quality gate (lint + type + test + audit) | `just verify` |

## Stack and capabilities
- **Static export**: `next.config.mjs` uses `output: "export"` and unoptimized images for export-friendly hosting.
- **Catalog**: static dataset in `frontend/lib/shop/data.ts` (12 products, 2 categories) with filters for family, color, size, price, and sort order.
- **i18n**: lightweight `IntlProvider` with English default and Spanish secondary; messages live in `frontend/lib/i18n/messages.ts`.
- **Theme**: light/dark/system toggle via `ThemeProvider`, persisted in `localStorage`.
- **Cart**: Zustand store persisted to `localStorage`; totals rendered in USD and CRC via helpers in `frontend/lib/currency.ts`.
- **Checkout demo**: client-only form (native validation) that generates a `DEMO-xxxx` code and routes to `/confirmacion`.
- **SEO**: per-page metadata plus `app/sitemap.ts` and `app/robots.ts` driven by the static dataset.
- **Accessibility**: visible focus states, empty states, keyboardable header/footer; see `docs/accessibility-checklist.md`.

## Routes and IA (App Router)
- `/` home with the 360 container, featured/new arrivals, category tiles, and asset guardrails.
- `/catalogo` catalog with client-side filters and empty-state card.
- `/categorias` and `/categorias/[slug]` category landing pages with featured products.
- `/productos/[slug]` product detail with gallery, selectors, tabs, and related items.
- `/buscar` instant search (top 12).
- `/carrito` persisted cart plus summary; `/checkout` client-side form; `/confirmacion` consumes `?order=CODE`.
- `/sitemap.xml` and `/robots.txt` generated from the same static data.

## Assets and data
- Product and category data: `frontend/lib/shop/data.ts`.
- Public assets: `frontend/public/assets/productos/` (SVG placeholders today). Naming convention: `{category}-{slug}-{color}-{view}.webp|svg`.
- 360 hero placeholder video lives in `frontend/public/assets/productos/zapatos/360/`. Update `Hero360Video` if you swap the asset.
- Full guidance is in `docs/assets-guide.md`.

## Build and deploy
1. `pnpm build` -> `frontend/out` (static export).
2. Host `frontend/out` on Vercel static, Netlify, S3 + CDN, or any static server. Set `NEXT_PUBLIC_SITE_URL` at build time to brand the sitemap/robots.

## Quality and testing
- Automated: `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build`.
- Manual flows live in `docs/testing-cases.md`.
- Accessibility checklist in `docs/accessibility-checklist.md`.

## Project layout
```
frontend/
  app/             # App Router routes (Spanish slugs), sitemap/robots
  components/      # UI (hero 360, catalog, cart, checkout, layout, i18n, theme)
  lib/             # Shop data, filters, cart store, i18n helpers, currency utils
  public/assets/   # Placeholders and future 360 assets
docs/
  navigation-map.md
  assets-guide.md
  accessibility-checklist.md
  testing-cases.md
  wireframes/
```

## Troubleshooting
- `window is not defined`: make sure `useCartStore`/`useI18n` live in `"use client"` components.
- Missing export: confirm `output: "export"` is intact and that product/category slugs are covered by `generateStaticParams`.
- Empty `/out`: rerun `pnpm build` and ensure lint/type-check/test all pass first.
