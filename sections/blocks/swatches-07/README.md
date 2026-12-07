# Swatches 07 - Every shade

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `swatches-07` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Swatches 07 - Every shade** in the Theme Editor.

## Files

- `sections/blko-swatches-07.liquid`
- `assets/blko-swatches-07.css`
- `assets/blko-swatches-07.js`
- `snippets/blko-vm-variant-image.liquid`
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
2. Theme Editor → Add section → **Swatches 07 - Every shade**.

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
| `anchor` | text | Section anchor | range |
| `heading` | text | Heading | Every shade, side by side |
| `text` | text | Text |  |
| `single_label` | text | Count label, one | shade |
| `plural_label` | text | Count label, many | shades |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `formula` (Product)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `text` | text | Note |  |

- Each product row shows every variant with its variant image (or the product image). With no product blocks, the first three products of the store are shown.
