# Product 08 - Velmae store

The Blocko page `product-08` (theme **Velmae**) as a Shopify OS 2.0 page: the product page: gallery and shade picker with Add to bag, the results in numbers, before and after, what is in it, a row of the product's own photos, the refill and recycle steps, questions, the tint worn by real skin tones, products you may also like, then reviews.

Built from the Velmae library blocks (each one also lives on its own in `liquid/blocks/<id>/` with its README and
settings table). Every block carries the Velmae look (colours, fonts, corners) in its own CSS, so the page needs no
theme section and runs in any OS 2.0 theme.

## Sections

| Group / template | Section | Blocko variant |
|---|---|---|
| header group | `blko-header-41` | Header 41 - Shade-first bar |
| `product.product-08.json` | `blko-product-detail-43` | Product detail 43 - Shade-first |
| `product.product-08.json` | `blko-clinical-results-04` | Clinical results 04 - Plain claims |
| `product.product-08.json` | `blko-before-after-14` | Before after 14 - Product slider |
| `product.product-08.json` | `blko-ingredients-10` | Ingredients 10 - Ingredients and use |
| `product.product-08.json` | `blko-gallery-11` | Gallery 11 - Product photo row |
| `product.product-08.json` | `blko-process-steps-07` | Process steps 07 - Recycle steps |
| `product.product-08.json` | `blko-product-qa-08` | Product Q&A 08 - Product questions |
| `product.product-08.json` | `blko-ugc-gallery-23` | UGC gallery 23 - Worn on skin |
| `product.product-08.json` | `blko-recommendations-76` | Recommendations 76 - You may also like |
| `product.product-08.json` | `blko-reviews-57` | Reviews 57 - Shade reviews |
| footer group | `blko-footer-32` | Footer 32 - Shade advice |

## Files

- `sections/`, `snippets/` (`blko-vm-*` are shared by every Velmae block, keep one copy), `assets/` (CSS, JS, fonts).
- `locales/en.default.blko.json`.
- `templates/product.product-08.json` (the real template) and `templates/index.product-08.json` (the same content, used by the local render tools only; don't install it).
- `groups/header-group.json`, `groups/footer-group.json`.

## Install

1. Copy `sections/`, `snippets/`, `assets/` and `locales/` into the same folders of your theme. If the theme already has
   `locales/en.default.json`, merge the `blko*` keys from `locales/en.default.blko.json` into it.
2. Copy `templates/product.product-08.json` into the theme's `templates/` folder, then assign the `product-08` template to the product in Products.
3. Header and footer: either copy `groups/header-group.json` and `groups/footer-group.json` into `sections/` (this replaces the theme's header and footer on every page), or add the header and footer sections to the existing groups in the Theme Editor.
4. Theme Editor: pick menus, products, collections and photos. Left blank, the sections use your store's products and
   Shopify placeholders; nothing is invented (no reviews, press or claims by default).
