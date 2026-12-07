# Order tracking 14 - Track your order

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `order-tracking-14` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Track your order** in the Theme Editor.

## Files

- `sections/blko-order-tracking-14.liquid`
- `assets/blko-order-tracking-14.css`
- `assets/blko-order-tracking-14.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
- `snippets/blko-vm-order-shade.liquid`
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
2. Theme Editor → Add section → **Track your order**.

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
| `heading` | text | Heading | Track your order |
| `intro` | textarea | Text | Find your parcel, from the shipping email to … |
| `account_heading` | text | Account heading | Track from your account |
| `account_text` | textarea | Account text | See your order status and find the exact shad… |
| `email_heading` | text | Email heading | Track from your email |
| `email_text` | textarea | Email text | If you checked out as a guest, open the track… |
| `faq_heading` | text | Heading | Delivery questions |
| `contact_link` | url | Contact link |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `question` (Question)

| id | type | label | default |
|---|---|---|---|
| `question` | text | Question |  |
| `answer` | richtext | Answer |  |

### Block `@app` (app blocks)

(none)

- Signed-in customers see their orders with status links and reorder buttons.
- A tracking app block replaces the guest email card.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
