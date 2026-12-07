# Product detail 43 - Shade-first

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `product-detail-43` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Shade-first** in the Theme Editor.

## Files

- `sections/blko-product-detail-43.liquid`
- `assets/blko-product-detail-43.css`
- `assets/blko-product-detail-43.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
- `snippets/blko-vm-price.liquid`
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
2. Theme Editor → Add section → **Shade-first**.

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
| `product` | product | Product |  |
| `bundle` | product | Related set |  |
| `sample_note` | text | Sample kit note |  |
| `swap_note` | text | Shade swap terms |  |
| `match_url` | url | Shade finder link |  |
| `guide_url` | url | Shade guide link |  |
| `restock_requests` | checkbox | Accept manual restock requests | True |
| `notify_url` | url | Restock contact link |  |
| `companion` | product_list | Pairs with product |  |
| `gallery_products` | product_list | Set contents gallery |  |
| `shipping_note` | text | Shipping note |  |
| `dispatch_note` | text | Dispatch estimate |  |
| `payment_terms` | checkbox | Show Shop Pay installments when eligible | True |
| `bundle_note` | text | Related set line |  |
| `points_per_dollar` | number | Points per 1 unit of currency |  |
| `points_note` | text | Points line |  |
| `ugc_heading` | text | Heading | Looks good on you |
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

### Block `ugc` (Customer photo)

| id | type | label | default |
|---|---|---|---|
| `image` | image_picker | Photo |  |
| `alt` | text | Alt text |  |
| `product` | product | Only on this product |  |

## How it behaves

- **Product.** On a product page it shows that product. On any other template it shows the **Product** setting, else the
  first product of the store.
- **Shade picker.** Products whose only option is "Shade" get round chips with a depth filter (All, Light, Medium, Deep,
  read from the shade name); other products keep a variant select, and products with two or more options get one select
  per option. Chips use the colour named in the shade-chip snippet or the variant image.
- **Gallery.** Variant photo first, then the **Set contents gallery** products, then on-skin, arm-swatch and texture
  photos from the product metafields `custom.on_skin`, `custom.arm_swatches`, `custom.texture` (variant `custom.on_skin`
  swaps per shade), then the rest of the product media. Tap a photo to open the zoom.
- **Sold out.** A sold-out variant turns the button into "Sold out" and shows the restock box: the **Restock contact
  link**, else a contact form (with **Accept manual restock requests**) that emails the store with the product and
  shade, else a link to all products. Automated back-in-stock alerts need an app.
- **Points, installments, notes.** The points box shows only when **Points per 1 unit of currency** is set (match your
  rewards app). Shop Pay installments show when the store is eligible. **Shipping note**, **Dispatch estimate** and
  **Shade swap terms** show only when filled.
- **Pairs with / Related set.** Shown only when you pick the products; nothing is suggested by default.
- **Recently viewed.** The section records each product the shopper opens, for the Recently viewed shelf.
- **Customer photos.** Photo blocks show under the buy box, per product or on every product; use photos you have
  permission to share.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
