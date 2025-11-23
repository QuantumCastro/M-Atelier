# Manual test cases - Meridian Atelier

| ID | Flow | Steps | Expected result |
| -- | ---- | ----- | --------------- |
| CT-01 | Hero 360 layout | Open `/` on desktop, tablet, and mobile (DevTools). | 360 container stays centered; aspect ratio is 4:3 on tablet/desktop and 1:1 on mobile; CTAs visible. |
| CT-02 | Keyboard navigation | Tab through header and footer links. | Focus order is logical; focus ring is visible; Enter activates links. |
| CT-03 | Catalog filters | On `/catalogo`, filter by family, color, size, price sort; then click "Clear". | Grid updates client-side; "load more" adds 6 items; clear resets to 9 visible items sorted by featured. |
| CT-04 | Catalog empty state | Combine impossible filters (for example, apparel + size 35 + a color that does not exist). | Empty-state card appears with the copy defined in translations. |
| CT-05 | Search | Visit `/buscar`, type queries like "lino", "oxford", and a nonsense term. | Up to 12 results render; empty state shows clear and "back to catalog" actions. |
| CT-06 | Product to cart | Open a product, pick a different color/size, add twice. | Cart merges the same product-color-size into one line up to 10 units; summary shows USD and CRC totals. |
| CT-07 | Cart persistence | Add items, then reload `/carrito`. | Items remain via `localStorage`; quantity controls respect the 10-unit cap. |
| CT-08 | Checkout validation | With items in cart, submit `/checkout` empty, then filled. | Browser blocks empty submit; filled submit generates `DEMO-xxxx`, clears cart, and redirects to `/confirmacion`. |
| CT-09 | Confirmation | Open `/confirmacion?order=TEST-1234` and then `/confirmacion` without a query. | Order code renders from the query string; falls back to `DEMO-0000` when missing. |
| CT-10 | Static export | Run `pnpm build` and inspect `frontend/out`. | All pages export without errors; `sitemap.xml` and `robots.txt` are present; no client errors on a static preview. |

## Recommended automated checks
- `pnpm lint`
- `pnpm type-check`
- `pnpm test`
- `pnpm build`
