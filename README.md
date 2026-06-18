# Pawsome Pantry — Demo Pet Food Store

A complete, self-contained static **pet food store** website built with vanilla
HTML, CSS, and JavaScript. No build step, no frameworks, no external
dependencies, and no network calls — everything runs straight from the files.

It is a multi-page demo store for dog and cat food (dry food, wet food, and
treats) featuring a catalog with search/filter/sort, product detail pages, a
persistent shopping cart, and a simulated checkout. **No real orders are
processed and no payment is taken.**

## Features

- **Home** — brand hero, call-to-action, and a featured products grid.
- **Catalog** — live search, species/category filters (combined with AND),
  sort by name or price, and a clear-filters reset.
- **Product detail** — reads `?id=` from the URL, quantity selector, add to
  cart with a toast, and a graceful "product not found" fallback.
- **Cart** — line items with quantity steppers, remove, live totals, an empty
  state, and a checkout button (disabled when empty). Persists in
  `localStorage` and stays in sync across browser tabs.
- **Checkout** — order summary, required-field + email validation, and a
  confirmation screen with a generated order reference (e.g. `PET-AB12CD`).
  Clearly labeled as a demo.
- **About / Contact** — brand story and placeholder contact details.
- Live cart-count badge in the shared header on every page.

## How to run

This site is fully static — there is **no build step**.

**Option 1 — just open the file**

Double-click `index.html` (or open it in your browser). It works over
`file://` because it uses classic `<script>` tags and `localStorage` (no ES
modules, no `fetch`).

**Option 2 — run a tiny local server** (recommended for a clean URL bar)

```bash
python3 -m http.server
```

Then visit <http://localhost:8000/> in your browser.

## Project structure

```
index.html              Home: hero + featured products
products.html           Catalog: search + filters + sort
product.html            Detail: reads ?id= from the URL
cart.html               Cart: line items, qty edit, remove, totals
checkout.html           Simulated checkout form + confirmation
about.html              About / contact
assets/css/styles.css   Shared responsive stylesheet
assets/js/products.js   Product catalog (window.PetStore.products)
assets/js/cart.js       Cart module (window.PetStore.cart, localStorage)
assets/js/ui.js         Shared UI: header/badge, cards, money format, toast
assets/js/home.js       Per-page entry script (home)
assets/js/catalog.js    Per-page entry script (catalog)
assets/js/product.js    Per-page entry script (product detail)
assets/js/cartPage.js   Per-page entry script (cart)
assets/js/checkout.js   Per-page entry script (checkout)
assets/js/about.js      Per-page entry script (about)
```

## Implementation notes

- All shared state lives on a single global namespace, `window.PetStore`.
- Money is stored as **integer cents** and only formatted for display.
- Cart persistence uses the `localStorage` key `petstore.cart.v1` and stores
  only an `{ id: qty }` map; product details are joined on demand.
- Product imagery uses emoji placeholders — no binary image files required.
- Data-derived strings are rendered with `textContent` (never `innerHTML`).
