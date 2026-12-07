# FAQ 68 - Search help

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `faq-68` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **FAQ 68 - Search help** in the Theme Editor.

## Files

- `sections/blko-faq-68.liquid`
- `assets/blko-faq-68.css`
- `assets/blko-faq-68.js`
- `snippets/blko-vm-content-help.liquid`
- `snippets/blko-vm-content-icon.liquid`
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
2. Theme Editor → Add section → **FAQ 68 - Search help**.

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
| `heading` | text | Heading | How can we help? |
| `intro` | textarea | Introduction | Search the answers below, or pick a topic. |
| `show_image` | checkbox | Show image | True |
| `image` | image_picker | Image |  |
| `help_heading` | text | Help heading | Still need a hand? |
| `help_text` | text | Help text | Write to us and we will reply by email. |
| `contact_link` | url | Contact page |  |
| `finder_link` | url | Shade finder |  |
| `tracking_link` | url | Order tracking |  |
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
| `group` | select | Topic | Shade |
| `question` | text | Question |  |
| `answer` | richtext | Answer |  |

### Block `@app` (app blocks)

(none)

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.

Gap: the own widget is not marked data-blko-own, so an app block shows next to it.
