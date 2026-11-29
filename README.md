# ORVELL — Drop 01 / Liquid Chrome

The ORVELL online store, a static site built with plain HTML, CSS and JavaScript (no build step, no dependencies).

**Live:** https://e0ruv.github.io/orvell/

## Drop 01

| # | Piece | USD | EUR | GBP | Sizes |
|---|-------|-----|-----|-----|-------|
| 01 | LINK HEAVY HOODIE — 480gsm hoodie | $148 | €136 | £117 | S · M · L · XL |
| 02 | LINK OVERSIZED TEE — 240gsm tee | $68 | €63 | £54 | S · M · L · XL |
| 03 | CHROME EMBROIDERED CAP — 3D embroidery | $54 | €50 | £43 | OS |
| 04 | LINK HEAVY ZIP-UP — 520gsm wordmark back print | $165 | €152 | £130 | S · M · L · XL |

Free worldwide shipping over $200, flat $12 below that. Prices are quoted in USD and converted in the
browser at fixed rates (EUR 0.92, GBP 0.79); the whole page — grid, quick view, bag and the free-shipping
threshold — updates instantly when the currency is switched.

## Structure

```
index.html          the whole store, one static page
style.css           dark editorial design system (mobile + desktop)
app.js              currency switching, quick view, bag, checkout notice
assets/web/*.jpg    product imagery used by the site (1200px, ~250KB each)
assets/emblem.webp  interlocking link emblem (transparent)
assets/favicon.png
assets/fonts/       Archivo and Inter Tight (self-hosted woff2, works offline)
```

## Behaviour

- The bag and the chosen currency persist in `localStorage` (`orvell.bag.v1`, `orvell.currency.v1`).
- Quick view asks for a size before adding to the bag; the bag drawer opens automatically.
- Checkout is not connected yet: the CHECKOUT button shows a notice with the item count and subtotal.
- Verified headless on desktop 1440×900 and iPhone 393×852: no console or page errors, no horizontal
  overflow, all images and fonts load.

## Run locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` directly works too, but fonts, images and the bag behave best over HTTP.

## Publishing

GitHub Pages, served from the `main` branch root. Push to `main` and the site rebuilds automatically.
