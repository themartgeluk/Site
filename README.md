# Vin d'Oc Puur Natuur — storefront recreation

A standalone, multi-file front-end recreation for GitHub Pages.

## Project structure

- `index.html` — page structure and metadata
- `assets/css/main.css` — stylesheet entry point
- `assets/css/base.css` — global styles and homepage layout
- `assets/css/store.css` — category and product detail layouts
- `assets/css/navigation.css` — navigation and editorial sections
- `assets/css/interactions.css` — cart, search and interactive UI styles
- `assets/js/products.js` — homepage product data and homepage behaviour
- `assets/js/store.js` — catalogue, category, search, product detail and information-page routing
- `assets/js/ui.js` — shared interface interactions
- `tests/smoke-check.mjs` — dependency-free structural and syntax checks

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

This is a front-end recreation. Product content and images are incomplete, and checkout, accounts, live stock, payment processing, order management and customer data require a real backend and authorised service integrations. No payment or order is actually processed by this static site.
