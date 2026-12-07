# Subscription 10 - Refill

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `subscription-10` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Subscription 10 - Refill** in the Theme Editor.

## Files

- `sections/blko-subscription-10.liquid`
- `assets/blko-subscription-10.css`
- `assets/blko-subscription-10.js`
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
2. Theme Editor → Add section → **Subscription 10 - Refill**.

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
| `heading` | text | Heading | Restock your skin prep |
| `intro` | textarea | Text | Replace the serum or moisturiser you reach fo… |
| `button_label` | text | Button label | Browse skin prep |
| `show_image` | checkbox | Show image | True |
| `hero_image` | image_picker | Hero image |  |
| `products_heading` | text | Products heading | Choose what to replenish |
| `faq_heading` | text | Questions heading | Plan your next restock |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `@app` (app blocks)

(none)

### Block `product` (Product)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `description` | text | Short description |  |

### Block `question` (Question)

| id | type | label | default |
|---|---|---|---|
| `question` | text | Question |  |
| `answer` | richtext | Answer |  |

- Without Product blocks the list shows the first four store products.
- A subscription app block replaces the product list.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
