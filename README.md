# Vin d'Oc Puur Natuur — storefront recreation

A standalone, multi-file front-end recreation of the Vin d'Oc Puur Natuur storefront.

## Project structure

- `index.html` — page structure, navigation, homepage and shared overlays
- `assets/css/main.css` — stylesheet entry point
- `assets/css/base.css` — global styles and homepage layout
- `assets/css/store.css` — category and product detail layouts
- `assets/css/navigation.css` — navigation and editorial sections
- `assets/css/interactions.css` — cart, search and interactive UI styles
- `assets/css/visual-fidelity.css` — final storefront-specific visual layer, responsive header, product shelves and original homepage section rhythm
- `assets/js/products.js` — homepage product shelves and homepage interactions
- `assets/js/catalog.js` — main product catalogue data
- `assets/js/categories.js` — category taxonomy and subcategory matching
- `assets/js/product-details.js` — detailed product copy, models, brands and product metadata
- `assets/js/catalog-extended.js` — additional verified DIY, No Plastic / Onderweg and In Huis catalogue entries and category matching
- `assets/js/store.js` — category, search, product detail and information-page rendering
- `assets/js/ui.js` — cart drawer, search suggestions and shared interface behaviour
- `tests/smoke-check.mjs` — structural and syntax checks

## Run locally

Open `index.html` in a browser, or serve this folder with any static HTTP server.

## Run checks

Install Node.js, then run:

```sh
npm test
```

## Deploy

Enable GitHub Pages for the `main` branch and repository root. Asset references are relative, so the project can run from a repository subpath.

## Current limitations

This is a front-end recreation, not a connected copy of the original shop platform. Some original product photography and catalogue content remain incomplete. The homepage structure, header, navigation, product shelves and typography have received a dedicated visual reconstruction pass. The cart is local/demo-only; checkout, customer accounts, live stock, payment processing, order management, email and customer data require a real backend and authorised service integrations. No payment or order is actually processed by this static site.
