# Cart page 38 - Bag with rewards

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `cart-page-38` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Bag with rewards** in the Theme Editor.

## Files

- `sections/blko-cart-page-38.liquid`
- `assets/blko-cart-page-38.css`
- `assets/blko-cart-page-38.js`
- `snippets/blko-vm-bag-offers.liquid`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
- `snippets/blko-vm-price.liquid`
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
2. Theme Editor → Add section → **Bag with rewards**.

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
| `shipping_minimum` | number | Free shipping minimum | 0 |
| `gift_product` | product | Gift product |  |
| `gift_minimum` | number | Gift minimum | 45 |
| `enable_gift` | checkbox | Show gift milestone | False |
| `pairing` | product_list | Sample kit or shade pairing |  |
| `recommendations` | product_list | Recommended products |  |
| `bestsellers` | collection | Empty bag collection |  |
| `finder_link` | url | Shade finder link |  |
| `order_note` | checkbox | Allow an order note | False |
| `swap_note` | text | Shade swap terms near checkout |  |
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

- Empty bag: shows products from the "Empty bag collection" setting; left blank, it shows products from the whole store. Set "Shade finder link" to add a Find your shade button.
- Reward meter and gift: off until you set the goals and the gift product in the section settings. The gift is added as a normal line with a `_blko_vm_sample` property; make it free with an automatic discount in Shopify.
- The bag refreshes itself through Shopify's section rendering after every change, so quantity, remove, shade swap and discount codes update without a page reload.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
