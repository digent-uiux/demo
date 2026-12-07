# Hero 59 - Shade on skin

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `hero-59` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Hero 59 - Shade on skin** in the Theme Editor.

## Files

- `sections/blko-hero-59.liquid`
- `assets/blko-hero-59.css`
- `assets/blko-hero-59.js`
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
2. Theme Editor → Add section → **Hero 59 - Shade on skin**.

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
| `image` | image_picker | Campaign image |  |
| `image_mobile` | image_picker | Mobile image |  |
| `image_alt` | text | Image description |  |
| `heading` | text | Heading | Made to wear every day |
| `description` | textarea | Description |  |
| `link` | url | Button link |  |
| `link_label` | text | Button label | Shop now |
| `text_colour` | select | Text over image | dark |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

## How it behaves

- **No photo.** Without a campaign image the live store shows the heading and button on a calm tinted panel; the Theme
  Editor shows Shopify's placeholder drawing as a cue to add one.
