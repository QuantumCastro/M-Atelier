# Accessibility checklist (AA) - Meridian Atelier

| Category | Item | Status |
| --- | --- | --- |
| Perceivable | Text/background contrast meets 4.5:1 using tokens in `frontend/app/globals.css`. | TODO |
|  | Product and hero media include descriptive `alt`; fallback text shows the category when no image exists. | TODO |
|  | Layout stays readable on desktop/tablet/mobile (catalog grid 3/2/1, hero container keeps 4:3 or 1:1). | TODO |
| Operable | Header/footer navigation is focusable in logical order with a visible focus ring. | TODO |
|  | Cart quantity controls expose `aria-label` and stay reachable via keyboard. | TODO |
|  | Forms use explicit `<label>` and HTML validation; `reportValidity` blocks empty submissions. | TODO |
| Understandable | Language attribute matches the active locale; copy for errors and empty states is present. | TODO |
|  | Search/catalog empty states include guidance and action links. | TODO |
| Robust | Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) wrap major areas. | TODO |
|  | `sitemap.xml` and `robots.txt` ship with the static export. | TODO |

## Known gaps to track
- No live region announces "added to cart" yet; consider `aria-live="polite"` near the cart button.
- Breadcrumb shortcuts (ARIA `nav` landmarks) are not implemented; priority is low for this demo.
- Automated axe/Lighthouse pass not recorded for this commit; run before release.
