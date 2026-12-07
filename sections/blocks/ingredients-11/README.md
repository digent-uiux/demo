# Ingredients 11 - What's in it

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `ingredients-11` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **What's in it** in the Theme Editor.

## Files

- `sections/blko-ingredients-11.liquid`
- `assets/blko-ingredients-11.css`
- `assets/blko-ingredients-11.js`
- `snippets/blko-vm-media-fallback.liquid`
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
2. Theme Editor → Add section → **What's in it**.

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
| `heading` | text | Heading | What’s in it |
| `intro` | textarea | Text | Look up ingredients by product and see what e… |
| `show_image` | checkbox | Show image | True |
| `image` | image_picker | Formula texture photo |  |
| `lookup_heading` | text | Product list heading | Look up a product |
| `products` | product_list | Products |  |
| `commitment_title_1` | text | Commitment 1 title | A job for your skin |
| `commitment_1` | text | Commitment 1 description | See what each base is designed to do for your… |
| `commitment_title_2` | text | Commitment 2 title | Finish in plain words |
| `commitment_2` | text | Commitment 2 description | See how each base is meant to look and feel w… |
| `commitment_title_3` | text | Commitment 3 title | Why it’s in the formula |
| `commitment_3` | text | Commitment 3 description | Featured ingredients come with a short explan… |
| `commitment_title_4` | text | Commitment 4 title | The complete list |
| `commitment_4` | text | Commitment 4 description | Check the product packaging for the full ingr… |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `formula` (Product ingredients)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `full_list` | richtext | Verified full ingredient list |  |
| `ingredient_1` | text | Ingredient 1 |  |
| `role_1` | text | What ingredient 1 does |  |
| `ingredient_2` | text | Ingredient 2 |  |
| `role_2` | text | What ingredient 2 does |  |
| `ingredient_3` | text | Ingredient 3 |  |
| `role_3` | text | What ingredient 3 does |  |
