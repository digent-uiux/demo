# Collection grid 52 - Shade cards

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `collection-grid-52` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Collection grid 52** in the Theme Editor.

## Files

- `sections/blko-collection-grid-52.liquid`
- `assets/blko-collection-grid-52.css`
- `assets/blko-collection-grid-52.js`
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
2. Theme Editor → Add section → **Collection grid 52**.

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
| `banner_image` | image_picker | Editorial photo beside the title |  |
| `banner_line` | text | Line under the title |  |
| `show_title` | checkbox | Show collection title | True |
| `grid_title` | text | Grid heading when collection title is hidden | Shop the sets |
| `per_page` | range | Products per page | 24 |
| `reviews_app` | checkbox | Show ratings from your reviews app | True |
| `finder_url` | url | Shade guide link |  |
| `finder_image` | image_picker | Shade guide image |  |
| `finder_title` | text | Shade guide heading | See your shade in daylight |
| `finder_label` | text | Shade guide link label | Open the shade guide |
| `offer_title` | text | Current offer title |  |
| `offer_url` | url | Current offer link |  |
| `offer_image` | image_picker | Current offer image |  |
| `offer_link` | text | Offer link label | See the offer |
| `rail_collection` | collection | Collection |  |
| `rail_title` | text | Heading |  |
| `seo_title` | text | Heading |  |
| `seo_text` | richtext | Text |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `editorial` (Editorial photo)

| id | type | label | default |
|---|---|---|---|
| `image` | image_picker | Photo |  |
| `after` | range | Show after product | 6 |
| `side` | select | Side on desktop | right |
| `title` | text | Heading |  |
| `text` | text | Text |  |
| `link` | url | Link |  |
| `link_label` | text | Link label |  |

### Block `@app` (app blocks)

(none)

- On a collection page the grid lists that collection with Shopify's filters and sort (turn filters on in Search & Discovery). On any other template it lists all products; filters only appear on collection pages.
- "Shop by depth" appears when the collection has a filter on the `custom.shade_depth` metafield with Light, Medium and Deep values.
- "Quick view" opens the product page unless your theme has a quick view drawer listening for `data-vm-quick-trigger`.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
