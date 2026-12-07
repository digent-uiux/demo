# Product story 63 - Counter story

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `product-story-63` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Product story 63** in the Theme Editor.

## Files

- `sections/blko-product-story-63.liquid`
- `assets/blko-product-story-63.css`
- `assets/blko-product-story-63.js`
- `snippets/blko-vm-media-fallback.liquid`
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
2. Theme Editor → Add section → **Product story 63**.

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
| `heading` | text | Heading | A better match starts at the counter |
| `intro` | text | Introduction | At the counter, the right shade often takes t… |
| `promise` | richtext | Sample information | <p>Try a little along your jaw before you com… |
| `counter_heading` | text | Tips heading | At the counter |
| `try_heading` | text | Sample heading | Make room to try |
| `sample_label` | text | Sample kit label | See the sample kit |
| `sample_link` | url | Sample kit |  |
| `swap_link` | url | Return policy link |  |
| `swap_label` | text | Return policy label | Read the return policy |
| `studio_image` | image_picker | Studio image |  |
| `lab_image` | image_picker | Lab image |  |
| `daylight_title` | text | Daylight tip title | Start by the window |
| `daylight` | text | Daylight tip |  |
| `undertone_title` | text | Undertone tip title | Compare undertones |
| `undertone` | text | Undertone tip |  |
| `finish_title` | text | Finish tip title | See the finish |
| `finish` | text | Finish tip |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |
