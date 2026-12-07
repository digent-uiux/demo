# Page header 88 - Student pricing

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `page-header-88` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Student pricing** in the Theme Editor.

## Files

- `sections/blko-page-header-88.liquid`
- `assets/blko-page-header-88.css`
- `assets/blko-page-header-88.js`
- `snippets/blko-vm-button.liquid`
- `snippets/blko-vm-icon.liquid`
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
2. Theme Editor → Add section → **Student pricing**.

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
| `heading_accent` | text | Heading first line |  |
| `heading` | text | Heading | Student pricing |
| `intro` | text | Intro |  |
| `offer` | text | Offer figure |  |
| `offer_text` | text | Offer line |  |
| `verify_label` | text | Verify button label | Verify student status |
| `verify_url` | url | Verification link |  |
| `register_label` | text | Button label without verification | Create an account |
| `account_label` | text | Button label for signed-in customers | Go to my account |
| `verify_note` | text | Note under the button |  |
| `secondary_label` | text | Second link label |  |
| `secondary_url` | text | Second link |  |
| `show_image` | checkbox | Show image | True |
| `image` | image_picker | Image |  |
| `card_title` | text | Card over image title |  |
| `card_text` | text | Card over image text |  |
| `card_url` | text | Card link |  |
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

- The button goes to the verification link when set; otherwise to account registration, or to the account page for signed-in customers. An app block (for example a student verification app) replaces the button.
- Without an image, a store product photo fills the photo slot. Turn off "Show image" for a text-only header.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
