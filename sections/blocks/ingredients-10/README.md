# Ingredients 10 - Ingredients and use

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `ingredients-10` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Ingredients and use** in the Theme Editor.

## Files

- `sections/blko-ingredients-10.liquid`
- `assets/blko-ingredients-10.css`
- `assets/blko-ingredients-10.js`
- `snippets/blko-vm-in-scope.liquid`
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
2. Theme Editor → Add section → **Ingredients and use**.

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
| `ingredients_heading` | text | Ingredients heading | What’s in it |
| `ingredients_image` | image_picker | Ingredients photo |  |
| `use_heading` | text | How to use heading | How to use |
| `video` | video | How to use video |  |
| `use_image` | image_picker | How to use photo |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `ingredient` (Key ingredient)

| id | type | label | default |
|---|---|---|---|
| `name` | text | Ingredient |  |
| `job` | text | What it does |  |
| `every_product` | checkbox | Show on every product | False |
| `only_product` | product | Or only on this product |  |

### Block `step` (Step)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Title |  |
| `text` | text | Text |  |
| `every_product` | checkbox | Show on every product | False |
| `only_product` | product | Or only on this product |  |

## How it behaves

- Ingredients panel: product metafields `custom.ingredient_jobs`, `custom.ingredients` (full list in an accordion) or
  ingredient blocks; texture photo from `custom.texture` or the section photo.
- How to use: step blocks, `custom.application_steps` or `custom.how_to_use`; video from `custom.application_video` or
  the section video (muted, loops only on screen, play/pause button), else a photo from `custom.application_image` or the
  section photo.
- Without any of these the section stays hidden and the theme editor shows a hint.
