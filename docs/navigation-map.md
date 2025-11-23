# Navigation map - Meridian Atelier

| Path | UI name | Purpose | Data | Notes |
| --- | --- | --- | --- | --- |
| `/` | Home | Hero with 360 container, featured and new arrivals, category tiles, and asset guardrails. | `getFeaturedProducts`, `getNewestProducts`, `getAllCategories` | Hero keeps 1:1 on mobile and 4:3 on larger viewports. |
| `/catalogo` | Catalog | Filterable grid (family, color, size, price, sort) with empty-state card. | `getAllProducts` | Client-side filtering; default sort is featured. |
| `/categorias` | Categories | Directory of category cards with featured items. | `getAllCategories`, `getAllProducts` | Links to `/categorias/[slug]`. |
| `/categorias/[slug]` | Category page | Category hero plus catalog limited to that category. | `getAllCategories`, `getAllProducts` | Filters start prefilled with the current category. |
| `/productos/[slug]` | Product detail | Gallery, selectors for color/size, pricing with discount, add to cart, related grid. | `getAllProducts` | Related items are pulled from the same category. |
| `/buscar` | Search | Instant search results (top 12) and empty state. | `getAllProducts` | Query input uses client-side filtering only. |
| `/carrito` | Cart | Persisted cart with quantity controls and USD/CRC summary. | `useCartStore` (Zustand) | Empty-state CTA returns to the catalog. |
| `/checkout` | Checkout | Client-only form with HTML validation and order summary. | Cart store | Generates `DEMO-xxxx` code and clears the cart. |
| `/confirmacion` | Confirmation | Displays the order code from `?order=` and a CTA to keep shopping. | `useSearchParams` | Defaults to `DEMO-0000` when the query is missing. |
| `/sitemap.xml` | SEO | Static sitemap built from all products, categories, and main pages. | `app/sitemap.ts` | Uses `NEXT_PUBLIC_SITE_URL` or the demo fallback URL. |
| `/robots.txt` | SEO | Allows the site, points to the sitemap, blocks `/api` and `/admin`. | `app/robots.ts` | Ships with the static export. |

## Primary flows
- Home -> Catalog -> Product detail -> Cart -> Checkout -> Confirmation.
- Home -> Categories -> Category detail -> Product detail -> Cart.
- Header search -> Search -> Product detail or Catalog.
