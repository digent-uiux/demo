# Clinical results 04 - Plain claims

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `clinical-results-04` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Plain claims** in the Theme Editor.

## Files

- `sections/blko-clinical-results-04.liquid`
- `assets/blko-clinical-results-04.css`
- `assets/blko-clinical-results-04.js`
- `snippets/blko-vm-in-scope.liquid`
- `snippets/blko-vm-shade-colour.liquid`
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
2. Theme Editor → Add section → **Plain claims**.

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
| `product` | product | Product |  |
| `label` | text | Heading for screen readers |  |
| `show_shades` | checkbox | Show shade swatches under the photo | True |
| `shades_label` | text | Shade range label for screen readers | Shades |
| `image` | image_picker | Photo |  |
| `results_source` | text | Results source line |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `claim` (Claim)

| id | type | label | default |
|---|---|---|---|
| `text` | text | Claim |  |
| `every_product` | checkbox | Show on every product | False |
| `only_product` | product | Or only on this product |  |

### Block `result` (Result)

| id | type | label | default |
|---|---|---|---|
| `value` | text | Figure |  |
| `text` | text | What it measured |  |
| `every_product` | checkbox | Show on every product | False |
| `only_product` | product | Or only on this product |  |

## How it behaves

- Claims come from the product metafield `custom.claims` (list of single-line text) or claim blocks; results from
  `custom.results` (JSON) or result blocks with the source line. Nothing is shown by default: without claims or results
  the section stays hidden and the theme editor shows a hint. Only add claims you can support.
- The photo is `custom.claims_image`, then `custom.arm_swatches`, the section photo, `custom.texture`, then the product
  image. For products whose only option is Shade, swatches under the photo pick that shade in the buy box; the photo
  changes to the variant metafield `custom.on_skin` when set.
