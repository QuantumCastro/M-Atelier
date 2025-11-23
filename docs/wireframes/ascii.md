# Wireframes ASCII v1 - Meridian Atelier

> Conventions: `[]` = interactive, `####` = imagery, `----` = separators. Hero 360 keeps 4:3 on desktop/tablet and 1:1 on mobile.

## 1. Home
```
+---------------------------------------------------------------------+
| LOGO     [Search..................]  Nav: [Men][Women][Offers]  [??] |
+---------------------------------------------------------------------+
|                               HERO                                  |
|                 -------------- 360 CONTAINER --------------         |
|                 | ######################################## |        |
|                 | #    360 placeholder (4:3 or 1:1)       # |        |
|                 | ######################################## |        |
|                 --------------------------------------------        |
|                              [Shop now]                             |
+---------------------------------------------------------------------+
| FEATURED (3 cols D / 2 T / 1 M)                                     |
| +--------------+ +--------------+ +--------------+                  |
| | #### Image ##| | #### Image ##| | #### Image ##|                  |
| | Name | Price | | Name | Price | | Name | Price |                  |
| +--------------+ +--------------+ +--------------+                  |
+---------------------------------------------------------------------+
| FOOTER: Links | Terms | Privacy | Contact                            |
+---------------------------------------------------------------------+
```

## 2. Catalog / Category
```
+---------------------------------------------------------------------+
| LOGO  [Search...............]  Nav...[??]                           |
+---------------------------------------------------------------------+
| Breadcrumb: Home > Shoes                                             |
+---------------------------------------------------------------------+
| [Filters ?] [Sort ?] [Price ?] (filters open as panel on mobile)     |
+---------------------------------------------------------------------+
| PRODUCTS GRID (D: 4 / T: 3 / M: 2)                                   |
| +----Card----+ +----Card----+ +----Card----+ +----Card----+         |
| | #######    | | #######    | | #######    | | #######    |         |
| | Name       | | Name       | | Name       | | Name       |         |
| | $Price     | | $Price     | | $Price     | | $Price     |         |
| | [Add]      | | [Add]      | | [Add]      | | [Add]      |         |
| +------------+ +------------+ +------------+ +------------+         |
|                               [Load more]                            |
+---------------------------------------------------------------------+
```

## 3. Product detail
```
+---------------------------------------------------------------------+
| LOGO  [Search...] Nav...[??]                                        |
+---------------------------------------------------------------------+
| Breadcrumb: Home > Shoes > Sneaker X                                |
+-------------------------------+-------------------------------------+
|           GALLERY             |              INFO                   |
| +---------------------------+ |  Sneaker Model X                    |
| | ###### Main image ####### | |  ???? (120)  [Share]               |
| +---------------------------+ |  $Price   $Compare                  |
| [##] [##] [##] thumbnails     |  Color: [Black ?]  Size: [41 ?]     |
|                               |  [Add to cart] [Favorite]           |
|                               |  Delivery: 2-5 days (demo)          |
+-------------------------------+-------------------------------------+
| Tabs: [Description] [Details] [Care] [Returns]                      |
+---------------------------------------------------------------------+
| Related (D: 4 / T: 3 / M: 2)                                        |
+---------------------------------------------------------------------+
```

## 4. Cart
```
+---------------------------------------------------------------------+
| LOGO ... [?? Cart (3)]                                              |
+-------------------------------+-------------------------------------+
|             ITEMS             |              SUMMARY                |
| +-----+ Product name          |  Subtotal:     CRC  XX,XXX          |
| |###  | Color | Size          |  Shipping:     CRC   X,XXX          |
| +-----+ Qty: [ - ][ 2 ][ + ]  |  Taxes:        CRC   X,XXX          |
| $Price   [Remove]             |  -----------------------------      |
| ----------------------------- |  Total:        CRC  XX,XXX          |
| (repeat per item)             |  [Checkout]                         |
+-------------------------------+-------------------------------------+
```

## 5. Checkout and confirmation
```
+---------------------------------------------------------------------+
| LOGO ...                                                            |
+-------------------------------+-------------------------------------+
|        SHIPPING / DATA        |              SUMMARY                |
| Name          [___________]   |  Items (3)                          |
| Email         [___________]   |  Subtotal     CRC XX,XXX            |
| Address       [___________]   |  Shipping     CRC  X,XXX            |
| City / ZIP    [____] [____]   |  Taxes        CRC  X,XXX            |
| Phone         [___________]   |  Total        CRC XX,XXX            |
| [Confirm order (demo)]        |                                     |
+-------------------------------+-------------------------------------+
| CONFIRMATION (after submit):                                        |
|  ? Order #DEMO-1234 created. You will get a fake confirmation.      |
|  [Keep shopping]                                                   |
+---------------------------------------------------------------------+
```

## 6. Empty states / error
```
[Empty search results]
+----------------------------------+
| (??) No matches found            |
| [Clear filters] [Back to catalog]|
+----------------------------------+

[Empty cart]
+-------------------------------+
| (??) Your cart is empty       |
| [Browse products]             |
+-------------------------------+
```

## 7. Key components
```
[Header]
LOGO | [Search.................] | Nav links | [??]

[Product card]
+------------------+
| #### Placeholder |
| Name             |
| $Price           |
| [Add]            |
+------------------+

[Filter select]
[Family ?]  [Size ?]  [Color ?]  [Price ?]
```

## 8. Visual tokens
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 px.
- Radius: 8 px for cards, 12 px for primary CTAs.
- Soft shadows on cards and overlays.
- Typography: Inter with 600 for titles, 400 for body.
- Palette driven by CSS vars in `globals.css` with `--brand` accent.
- Hover/focus show a visible ring; keyboard focus in header/nav/buttons is mandatory.
