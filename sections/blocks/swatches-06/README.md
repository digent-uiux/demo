# Swatches 06 - Shade guide and services

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `swatches-06` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Shade guide and services** in the Theme Editor.

## Files

- `sections/blko-swatches-06.liquid`
- `assets/blko-swatches-06.css`
- `assets/blko-swatches-06.js`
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
2. Theme Editor → Add section → **Shade guide and services**.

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
| `tint_skin_image` | image_picker | Tint on skin |  |
| `concealer_skin_image` | image_picker | Concealer on skin |  |
| `wall_text` | textarea | Shade wall text | Named by depth, then undertone. Open a shade … |
| `formula_heading` | text | Formula heading | Choose your formula |
| `comparison_heading` | text | Comparison heading | Tint and concealer, depth by depth |
| `comparison_text` | textarea | Comparison text | Same depth group, two formulas. Start here if… |
| `faq_heading` | text | Questions heading | Shade questions |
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

### Block `conversion` (Shade conversion)

| id | type | label | default |
|---|---|---|---|
| `current` | text | Current shade |  |
| `match` | text | Suggested shade |  |
| `url` | url | Shade link |  |

### Block `service` (Service)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Title |  |
| `body` | richtext | Details |  |
| `url` | url | Policy link |  |

### Block `faq` (Question)

| id | type | label | default |
|---|---|---|---|
| `question` | text | Question |  |
| `answer` | richtext | Answer |  |

### Block `@app` (app blocks)

(none)

- The shade wall, formula cards and depth comparison use the chosen skin tint and concealer (blank: the first available product whose first option is Shade).
- Shade dots use the Shopify colour swatch of each shade, else the Shade colours setting.
- The ids shade-wall and shade-comparison are the targets of the links in Page header 85 - Shade guide.
- An app block (for example a photo shade match) shows with the services and replaces the Match my current shade table.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
