# Page header 92 - Less to throw away

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `page-header-92` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Less to throw away** in the Theme Editor.

## Files

- `sections/blko-page-header-92.liquid`
- `assets/blko-page-header-92.css`
- `assets/blko-page-header-92.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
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
2. Theme Editor → Add section → **Less to throw away**.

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
| `heading` | text | Heading, first line | How we pack |
| `heading_2` | text | Heading, second line |  |
| `text` | richtext | Introduction |  |
| `button_label` | text | Button label |  |
| `button_link` | url | Button link |  |
| `link_label` | text | Second link label |  |
| `link_url` | url | Second link |  |
| `image` | image_picker | Image |  |
| `caption` | text | Image caption |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `fact` (Fact)

| id | type | label | default |
|---|---|---|---|
| `figure` | text | Figure |  |
| `label` | text | What it counts |  |
