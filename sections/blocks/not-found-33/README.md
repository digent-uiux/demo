# Not found 33 - Recovery

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `not-found-33` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Not found 33 - Recovery** in the Theme Editor.

## Files

- `sections/blko-not-found-33.liquid`
- `assets/blko-not-found-33.css`
- `assets/blko-not-found-33.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
- `snippets/blko-vm-media-fallback.liquid`
- `snippets/blko-vm-price.liquid`
- `snippets/blko-vm-product-card.liquid`
- `snippets/blko-vm-rating.liquid`
- `snippets/blko-vm-shade-chips.liquid`
- `snippets/blko-vm-variant-image.liquid`
- `snippets/blko-vm-wish-heart.liquid`
- `assets/blko-ui-core.css`
- `assets/blko-ui-motion.js`
- `assets/blko-f-libre-caslon-display.woff2`
- `assets/blko-f-rethink-sans.woff2`
- `snippets/blko-fonts-velmae.liquid`
- `locales/en.default.blko.json`

## Install

1. Copy each file into the same folder of your theme (`sections/`, `snippets/`, `assets/`, `locales/`).
   `blko-ui-*` files are shared by every Blocko section: keep one copy. If the theme already has `locales/en.default.json`,
   merge the `blko` / `blko_ui` keys from `locales/en.default.blko.json` into it.
2. Theme Editor → Add section → **Not found 33 - Recovery**.

## Install by editing theme code (Shopify Sidekick)

Ask Sidekick: "Create these files in my theme with exactly this content", then paste each file from the list above.
Sidekick can't upload binary files: upload the `.woff2` fonts in Online Store → Themes → Edit code → assets → Add a new asset,
or keep **Colors, fonts, corners** on "Follow my theme" (the default), which needs no bundled font.

## Look and settings

- Colours, fonts and corners: **Follow my theme** by default. In any theme the section takes the theme's heading and
  body fonts, the colour scheme picked in the section's **Color scheme** setting, and the theme's corner radius
  (in a Blocko theme, the theme's tokens). **Preset** switches to the bundled Velmae look (Libre Caslon Display + Rethink Sans, OFL, latin subset).
- Images: Shopify placeholders until you pick one.
- Padding: the top/bottom values are the desktop size; phones use 70%.

### Section settings

| id | type | label | default |
|---|---|---|---|
| `scheme` | select | Colour scheme | porcelain |
| `label` | text | Label | Page not found |
| `heading` | text | Heading | This page has moved on |
| `text` | textarea | Text | The link may be old or mistyped. Search the s… |
| `show_image` | checkbox | Show image | True |
| `image` | image_picker | Image |  |
| `tint_link` | url | First link |  |
| `tint_label` | text | First link label | Skin tint |
| `concealer_link` | url | Second link |  |
| `concealer_label` | text | Second link label | Concealer |
| `finder_link` | url | Shade finder |  |
| `show_products` | checkbox | Show products | True |
| `products_heading` | text | Heading | Popular right now |
| `products_text` | text | Text |  |
| `collection` | collection | Collection |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `product` (Product)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
