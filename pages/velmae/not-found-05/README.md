# Not found 05 - Velmae recovery

The Blocko page `not-found-05` (theme **Velmae**) as a Shopify OS 2.0 page: page not found: search the shop, quick links and a few products, then the ways to save with us.

Built from the Velmae library blocks (each one also lives on its own in `liquid/blocks/<id>/` with its README and
settings table). Every block carries the Velmae look (colours, fonts, corners) in its own CSS, so the page needs no
theme section and runs in any OS 2.0 theme.

## Sections

| Group / template | Section | Blocko variant |
|---|---|---|
| header group | `blko-header-41` | Header 41 - Shade-first bar |
| `404.not-found-05.json` | `blko-not-found-33` | Not found 33 - Recovery |
| `404.not-found-05.json` | `blko-collection-list-74` | Collection list 74 - Start with your shade |
| footer group | `blko-footer-32` | Footer 32 - Shade advice |

## Files

- `sections/`, `snippets/` (`blko-vm-*` are shared by every Velmae block, keep one copy), `assets/` (CSS, JS, fonts).
- `locales/en.default.blko.json`.
- `templates/404.not-found-05.json` (the real template) and `templates/index.not-found-05.json` (the same content, used by the local render tools only; don't install it).
- `groups/header-group.json`, `groups/footer-group.json`.

## Install

1. Copy `sections/`, `snippets/`, `assets/` and `locales/` into the same folders of your theme. If the theme already has
   `locales/en.default.json`, merge the `blko*` keys from `locales/en.default.blko.json` into it.
2. Copy `templates/404.not-found-05.json` into the theme's `templates/` folder, then rename it to `404.json` (Shopify has one `404` template; this replaces the theme's).
3. Header and footer: either copy `groups/header-group.json` and `groups/footer-group.json` into `sections/` (this replaces the theme's header and footer on every page), or add the header and footer sections to the existing groups in the Theme Editor.
4. Theme Editor: pick menus, products, collections and photos. Left blank, the sections use your store's products and
   Shopify placeholders; nothing is invented (no reviews, press or claims by default).
