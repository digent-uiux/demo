# Reviews 57 - Shade reviews

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `reviews-57` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Shade reviews** in the Theme Editor.

## Files

- `sections/blko-reviews-57.liquid`
- `assets/blko-reviews-57.css`
- `assets/blko-reviews-57.js`
- `snippets/blko-vm-rating.liquid`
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
2. Theme Editor → Add section → **Shade reviews**.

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
| `scheme` | select | Colour scheme | porcelain |
| `heading` | text | Heading | Reviews |
| `intro` | text | Intro |  |
| `page_size` | range | Reviews before Load more | 4 |
| `show_empty` | checkbox | Show an empty state without a reviews app | True |
| `empty_text` | text | Empty state text | Tried it? Tell us what you think. |
| `empty_label` | text | Write a review button | Write a review |
| `empty_link` | url | Write a review link |  |
| `contact_label` | text | Contact page button | Share your feedback |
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

## How it behaves

- The average and count come only from the standard review metafields (`reviews.rating`, `reviews.rating_count`), which
  reviews apps fill in.
- Add your reviews app's block to the section to list reviews. Without one, the section can list reviews from the product
  metafield `custom.review_list` (JSON: name, rating, date, title, body, shade, skin, photos, helpful) with shade and skin
  filters, sort, Load more, Helpful and a photo lightbox.
- With no reviews it shows a short empty state (turn it off with **Show an empty state**). "Write a review" goes to your
  review link, the app block, or the contact page.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
