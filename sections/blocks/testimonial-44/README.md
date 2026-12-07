# Testimonial 44 - Shade worn reviews

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `testimonial-44` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Shade worn reviews** in the Theme Editor.

## Files

- `sections/blko-testimonial-44.liquid`
- `assets/blko-testimonial-44.css`
- `assets/blko-testimonial-44.js`
- `snippets/blko-vm-account-swatch.liquid`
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
2. Theme Editor → Add section → **Shade worn reviews**.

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
| `heading` | text | Heading |  |
| `intro` | text | Intro |  |
| `image` | image_picker | Photo |  |
| `image_alt` | text | Photo description |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `review` (Review)

| id | type | label | default |
|---|---|---|---|
| `quote` | textarea | Quote |  |
| `author` | text | Customer name or initials |  |
| `product` | product | Product |  |
| `product_handle` | text | Fallback product handle |  |
| `product_label` | text | Short product name for the link |  |
| `shade` | text | Shade they wear |  |
| `skin_note` | text | Skin note |  |
| `rating` | range | Stars | 5 |

### Block `@app` (app blocks)

(none)

## How it behaves

- **Real reviews only.** Nothing ships by default: paste real customer quotes into Review blocks. The section stays
  hidden on the store until one has a quote; the Theme Editor shows a hint until then.
- **Shade swatch.** Type the shade exactly as the product's Shade option value: the swatch uses the option's swatch colour.
- **Reviews app.** An app block added to the section replaces the written list.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
