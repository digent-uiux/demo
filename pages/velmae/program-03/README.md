# Program 03 - Velmae refer

The Blocko page `program-03` (theme **Velmae**) as a Shopify OS 2.0 page: refer a friend: the offer and your link, three steps, what friends usually pick, the terms in short, then questions.

Built from the Velmae library blocks (each one also lives on its own in `liquid/blocks/<id>/` with its README and
settings table). Every block carries the Velmae look (colours, fonts, corners) in its own CSS, so the page needs no
theme section and runs in any OS 2.0 theme.

## Sections

| Group / template | Section | Blocko variant |
|---|---|---|
| header group | `blko-header-41` | Header 41 - Shade-first bar |
| `page.program-03.json` | `blko-referral-07` | Referral 07 - Invite |
| `page.program-03.json` | `blko-process-steps-08` | Process steps 08 - Program steps |
| `page.program-03.json` | `blko-featured-products-63` | Featured products 63 - Program rail |
| `page.program-03.json` | `blko-rich-text-11` | Rich text 11 - Closing band |
| `page.program-03.json` | `blko-faq-70` | FAQ 70 - Terms and questions |
| footer group | `blko-footer-32` | Footer 32 - Shade advice |

## Files

- `sections/`, `snippets/` (`blko-vm-*` are shared by every Velmae block, keep one copy), `assets/` (CSS, JS, fonts).
- `locales/en.default.blko.json`.
- `templates/page.program-03.json` (the real template) and `templates/index.program-03.json` (the same content, used by the local render tools only; don't install it).
- `groups/header-group.json`, `groups/footer-group.json`.

## Install

1. Copy `sections/`, `snippets/`, `assets/` and `locales/` into the same folders of your theme. If the theme already has
   `locales/en.default.json`, merge the `blko*` keys from `locales/en.default.blko.json` into it.
2. Copy `templates/page.program-03.json` into the theme's `templates/` folder, then assign the `program-03` template to the page in Online Store > Pages.
3. Header and footer: either copy `groups/header-group.json` and `groups/footer-group.json` into `sections/` (this replaces the theme's header and footer on every page), or add the header and footer sections to the existing groups in the Theme Editor.
4. Theme Editor: pick menus, products, collections and photos. Left blank, the sections use your store's products and
   Shopify placeholders; nothing is invented (no reviews, press or claims by default).
