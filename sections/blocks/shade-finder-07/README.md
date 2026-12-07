# Shade finder 07 - Quiz

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `shade-finder-07` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Shade finder 07 - Quiz** in the Theme Editor.

## Files

- `sections/blko-shade-finder-07.liquid`
- `assets/blko-shade-finder-07.css`
- `assets/blko-shade-finder-07.js`
- `snippets/blko-vm-price.liquid`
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
2. Theme Editor → Add section → **Shade finder 07 - Quiz**.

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
| `tint` | product | Skin tint |  |
| `concealer` | product_list | Concealer |  |
| `light_photo` | image_picker | Light depth photo |  |
| `medium_photo` | image_picker | Medium depth photo |  |
| `deep_photo` | image_picker | Deep depth photo |  |
| `depth_photo_1` | image_picker | Depth tile 1 |  |
| `depth_photo_2` | image_picker | Depth tile 2 |  |
| `depth_photo_3` | image_picker | Depth tile 3 |  |
| `depth_photo_4` | image_picker | Depth tile 4 |  |
| `depth_photo_5` | image_picker | Depth tile 5 |  |
| `depth_photo_6` | image_picker | Depth tile 6 |  |
| `depth_photo_7` | image_picker | Depth tile 7 |  |
| `depth_photo_8` | image_picker | Depth tile 8 |  |
| `depth_photo_9` | image_picker | Depth tile 9 |  |
| `guide_link` | url | Shade guide link |  |
| `swatches` | textarea | Shade colours | 01 Fair Cool = #F1D9C9
02 Fair Neutral = #E9C… |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `sample` (Sample kit)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Sample kit product |  |

### Block `@app` (app blocks)

(none)

- The quiz reads the Shade variants of the chosen skin tint and concealer (blank: the first available product whose first option is Shade). Variant names should contain a depth word (fair, light, medium, tan, deep) and an undertone word (cool, neutral, warm); without depth words the section shows the shade guide link instead of the quiz.
- Depth tiles use your nine depth photos, else colours from the Shade colours setting.
- An app block in this section shows as an optional save-by-email form under the result; it sits beside the quiz, it does not replace it.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
