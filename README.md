# AURA — Sound, considered.

A responsive, static marketing site for **AURA**, a fictional audio-electronics studio. It is built with plain HTML, CSS and JavaScript — no frameworks, no build step, and no backend.

## Highlights

- Four complete pages sharing one design system
- Fluid, responsive layouts with a mobile navigation menu
- Scroll-reveal animations that degrade gracefully without JavaScript
- A shopping bag whose item count persists across pages via `localStorage`
- Product category filters, monthly/annual billing toggle, and an FAQ accordion
- Locally hosted fonts — works offline
- Accessible by default: labelled controls, ARIA attributes, keyboard-friendly navigation, and reduced-motion support

## Pages

| Page | What it covers |
| --- | --- |
| `index.html` | Home — hero, featured products, brand values, call to action |
| `about.html` | Studio story, key numbers, principles, contact call to action |
| `products.html` | Full catalog with category filters and add-to-bag buttons |
| `price.html` | Care plans with a billing toggle, a full price table, and FAQ |

## Getting started

No installation is required. You can either:

1. Open `index.html` directly in a browser, or
2. Serve the folder locally (recommended):

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>. With Node installed, `npx serve` works as well.

## Project structure

```
.
├── index.html
├── about.html
├── products.html
├── price.html
├── styles.css
├── script.js
├── fonts/
│   ├── fonts.css
│   ├── inter-*.woff2
│   ├── space-grotesk-*.woff2
│   └── ibm-plex-mono-*.woff2
└── img/
    └── aura-*.png
```

## How the interactions work

All behavior lives in `script.js`, wrapped in an IIFE and split into small, named initializers:

- `initNavigation()` — toggles the mobile menu and closes it when a link is clicked.
- `initReveals()` — uses `IntersectionObserver` to reveal `.reveal` elements with a subtle stagger; reveals everything immediately if the API is unavailable.
- `initCart()` — stores the item count under the `aura-cart-count` key, updates every `[data-cart-count]` badge, animates the badge, and shows a toast. A `storage` listener keeps tabs and pages in sync.
- `initFilters()` — filters products in `[data-product-grid]` by `data-category` and updates the result count and empty state.
- `initBilling()` — swaps monthly and annual prices and note text on the pricing page.
- `initFaq()` — keeps only one FAQ `<details>` item open at a time.

A `js` class is added to `<html>` at startup, so reveal animations only hide content when JavaScript is available.

## Design system

- **Palette:** warm paper (`#f0efe9`), graphite ink (`#15171b`), electric cobalt signal (`#2b44ff`).
- **Type:** Space Grotesk for display, Inter for body copy, IBM Plex Mono for labels and data — all self-hosted in `fonts/`.
- **Tokens:** colors, fonts, spacing and easing are defined in `:root` at the top of `styles.css`.
- **Motion:** all animation is disabled under `prefers-reduced-motion: reduce`.

## Customizing

- **Content:** edit copy directly in the relevant HTML file. Product buttons use `data-product` and `data-price` attributes that the cart reads.
- **Styles:** change the design tokens in `:root` in `styles.css`. Component rules are grouped by area, with media queries at the end of the file.
- **Cart:** change `STORAGE_KEY` in `script.js` to reset or namespace the saved count.
- **Images:** add new product images to `img/` and reference them from the HTML.

## Notes

This is a front-end-only demo: the bag tracks a count rather than real cart data, and there is no checkout or server. Built as a coding-challenge project (Day 17); feel free to reuse and adapt it.
