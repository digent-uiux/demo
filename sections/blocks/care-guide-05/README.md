# Care guide 05 - Where each part goes

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `care-guide-05` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Where each part goes** in the Theme Editor.

## Files

- `sections/blko-care-guide-05.liquid`
- `assets/blko-care-guide-05.css`
- `assets/blko-care-guide-05.js`
- `snippets/blko-vm-icon.liquid`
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
2. Theme Editor → Add section → **Where each part goes**.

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
| `heading` | text | Heading, first line | Where each part goes |
| `heading_2` | text | Heading, second line |  |
| `text` | richtext | Introduction |  |
| `note` | text | Local rules note | Recycling rules differ by area. Check your lo… |
| `picker_label` | text | Picker label | Choose a product |
| `missing_text` | text | Missing product text |  |
| `missing_label` | text | Missing product link label |  |
| `missing_url` | url | Missing product link |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `pack` (Pack)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `name` | text | Name override |  |
| `image` | image_picker | Pack photo |  |
| `summary` | text | Summary |  |
| `parts` | textarea | Parts |  |

- Add one Pack block per product. A blank product uses the store's products in order.
- Parts: one per line as `part | material | where it goes | tip`. A "where it goes" that mentions send, return or "back to us" is marked as a mail-back part; "waste", "rubbish" or "general" as general waste.
- Without JavaScript every pack shows in turn and each tab jumps to its pack.
