# Home 08 - Velmae store

The Blocko page `home-08` (theme **Velmae**) as a Shopify OS 2.0 page: the store home: a full-bleed tint campaign, the best sellers with shade dots, shop by category, a film rail you can shop, the campaign story, reviews, then the press.

Built from the Velmae library blocks (each one also lives on its own in `liquid/blocks/<id>/` with its README and
settings table). Every block carries the Velmae look (colours, fonts, corners) in its own CSS, so the page needs no
theme section and runs in any OS 2.0 theme.

## Sections

| Group / template | Section | Blocko variant |
|---|---|---|
| header group | `blko-announcement-14` | Announcement 14 - Offer line |
| header group | `blko-header-41` | Header 41 - Shade-first bar |
| `index.home-08.json` | `blko-hero-59` | Hero 59 - Shade on skin |
| `index.home-08.json` | `blko-featured-products-62` | Featured products 62 - Tabs with skin toggle |
| `index.home-08.json` | `blko-collection-list-73` | Collection list 73 - Five textures |
| `index.home-08.json` | `blko-shoppable-video-11` | Shoppable video 11 - How-to rail |
| `index.home-08.json` | `blko-image-with-text-44` | Image with text 44 - Full-bleed campaign |
| `index.home-08.json` | `blko-testimonial-44` | Testimonial 44 - Shade worn reviews |
| `index.home-08.json` | `blko-press-07` | Press 07 - Quote strip |
| footer group | `blko-footer-32` | Footer 32 - Shade advice |

## Files

- `sections/`, `snippets/` (`blko-vm-*` are shared by every Velmae block, keep one copy), `assets/` (CSS, JS, fonts).
- `locales/en.default.blko.json`.
- `templates/index.home-08.json` (the real template).
- `groups/header-group.json`, `groups/footer-group.json`.

## Install

1. Copy `sections/`, `snippets/`, `assets/` and `locales/` into the same folders of your theme. If the theme already has
   `locales/en.default.json`, merge the `blko*` keys from `locales/en.default.blko.json` into it.
2. Copy `templates/index.home-08.json` into the theme's `templates/` folder, then Online Store > Themes > Customize: pick the `index.home-08.json` home template.
3. Header and footer: either copy `groups/header-group.json` and `groups/footer-group.json` into `sections/` (this replaces the theme's header and footer on every page), or add the header and footer sections to the existing groups in the Theme Editor.
4. Theme Editor: pick menus, products, collections and photos. Left blank, the sections use your store's products and
   Shopify placeholders; nothing is invented (no reviews, press or claims by default).
