# Featured products 62 - Tabs with skin toggle

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `featured-products-62` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Tabs with skin toggle** in the Theme Editor.

## Files

- `sections/blko-featured-products-62.liquid`
- `assets/blko-featured-products-62.css`
- `assets/blko-featured-products-62.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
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
2. Theme Editor → Add section → **Tabs with skin toggle**.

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
| `heading` | text | Heading | Bestsellers |
| `reviews_app` | checkbox | Show ratings from your reviews app | True |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `shelf` (Collection tab)

| id | type | label | default |
|---|---|---|---|
| `label` | text | Tab label | All |
| `collection` | collection | Collection |  |
| `handle` | text | Fallback collection handle |  |

### Block `offer` (Shade kit panel)

| id | type | label | default |
|---|---|---|---|
| `value` | text | Verified value |  |
| `heading` | text | Heading | Try three shades |
| `text` | text | Description |  |
| `image` | image_picker | Photo |  |
| `label` | text | Link label | See offer |
| `url` | url | Destination |  |
| `product` | product | Kit product |  |
| `panel_scheme` | select | Panel colour scheme | espresso |
