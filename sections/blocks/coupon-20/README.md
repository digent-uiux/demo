# Coupon 20 - Offers on now

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `coupon-20` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Coupon 20 - Offers on now** in the Theme Editor.

## Files

- `sections/blko-coupon-20.liquid`
- `assets/blko-coupon-20.css`
- `assets/blko-coupon-20.js`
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
2. Theme Editor → Add section → **Coupon 20 - Offers on now**.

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
| `anchor` | text | Section anchor | offers |
| `heading` | text | Heading | On now |
| `text` | text | Text |  |
| `empty_text` | text | Message | There are no offers running right now. |
| `empty_label` | text | Link label | Shop all |
| `empty_url` | url | Link |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `feature` (Product offer)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `anchor` | text | Anchor |  |
| `title` | text | Title |  |
| `text` | richtext | Text |  |
| `badge` | text | Badge |  |
| `image` | image_picker | Image |  |
| `button_label` | text | Button label for products with choices | Choose options |

### Block `code` (Discount code)

| id | type | label | default |
|---|---|---|---|
| `anchor` | text | Anchor |  |
| `title` | text | Title | Code |
| `text` | richtext | Text |  |
| `code` | text | Code |  |
| `terms` | text | Terms line |  |

### Block `threshold` (Spend threshold)

| id | type | label | default |
|---|---|---|---|
| `anchor` | text | Anchor |  |
| `title` | text | Title | Spend threshold |
| `text` | richtext | Text |  |
| `amount` | number | Threshold in store currency |  |
| `link_label` | text | Link label |  |
| `url` | text | Link |  |

### Block `promise` (Standing offer)

| id | type | label | default |
|---|---|---|---|
| `anchor` | text | Anchor |  |
| `symbol` | select | Icon | swap |
| `title` | text | Title | Standing offer |
| `text` | richtext | Text |  |
| `link_label` | text | Link label |  |
| `url` | text | Link |  |

### Block `@app` (app blocks)

(none)

- Each tile is a block: Product offer (sale price and Add to bag; blank product uses the first store product), Discount code (Copy code button), Spend threshold, Standing offer, or an app block.
- The spend threshold bar starts from the bag on page load and follows it when shoppers add products on the page. Set the amount in store currency.
- With no blocks the section shows its "no offers" message.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
