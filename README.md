# Vin d'Oc Puur Natuur — storefront recreation

A standalone, multi-file storefront recreation for GitHub Pages.

## Project structure

- `index.html` — page structure and metadata
- `assets/css/main.css` — all storefront styling and responsive rules
- `assets/js/products.js` — homepage product data and homepage behaviour
- `assets/js/store.js` — category, search, product detail and information-page routing
- `assets/js/ui.js` — shared interface interactions

## Run locally

Open `index.html` in a browser, or serve this folder with any static HTTP server.

## Deploy

Enable GitHub Pages for the `main` branch and repository root. All asset references are relative, so the project can run from a repository subpath.

## Current limitations

This is a front-end recreation. Product content and images are incomplete, and checkout, accounts, live stock, payment processing, order management and customer data require a real backend and authorised service integrations. No payment or order is actually processed by this static site.
