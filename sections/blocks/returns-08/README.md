# Returns 08 - Swap request

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `returns-08` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Returns 08 - Swap request** in the Theme Editor.

## Files

- `sections/blko-returns-08.liquid`
- `assets/blko-returns-08.css`
- `assets/blko-returns-08.js`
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
2. Theme Editor → Add section → **Returns 08 - Swap request**.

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
| `heading` | text | Heading | Start a request |
| `text` | textarea | Text |  |
| `collection` | collection | Products with shades |  |
| `reasons_label` | text | Look question | How does it look? |
| `reasons` | text | Look options | Too light, Too dark, Too pink, Too yellow, To… |
| `submit_label` | text | Submit label | Send request |
| `form_note` | text | Note under the button |  |
| `success_heading` | text | Sent heading | Request sent |
| `success_text` | text | Sent text | We'll reply by email. |
| `side_heading` | text | Heading |  |
| `side_text` | textarea | Text |  |
| `side_link` | url | Link |  |
| `side_link_label` | text | Link label |  |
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

- **Where requests go.** Without an app block, each request is sent through Shopify's contact form and arrives in your
  store's contact email. Add your returns app's block to this section to handle requests there; it replaces the form.
- **Shade lists.** Products whose first option is named Shade (from the chosen collection, else the whole store) fill the
  Product, Shade you have and Shade you'd like lists. With none, the form asks for the product and shade as text.
- **Look question.** The options come from the comma separated list; leave it empty to hide the question.
- The section has the anchor `#blko-vm-swap-request`, so a button elsewhere on the page can link to it.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
