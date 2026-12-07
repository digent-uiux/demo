# Referral 07 - Invite

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `referral-07` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Referral 07 - Invite** in the Theme Editor.

## Files

- `sections/blko-referral-07.liquid`
- `assets/blko-referral-07.css`
- `assets/blko-referral-07.js`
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
2. Theme Editor → Add section → **Referral 07 - Invite**.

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
| `heading` | text | Heading | Share what works |
| `heading_2` | text | Heading, second line |  |
| `intro` | textarea | Intro | Invite a friend to try the shade that suits t… |
| `friend_label` | text | Friend label | Your friend gets |
| `friend_value` | text | Friend value |  |
| `friend_text` | text | Friend detail |  |
| `you_label` | text | Your label | You get |
| `you_value` | text | Your value |  |
| `you_text` | text | Your detail |  |
| `signed_out_heading` | text | Signed-out heading | Get your invite link |
| `signed_out_text` | text | Signed-out text | Sign in or create an account to start inviting. |
| `signed_in_heading` | text | Signed-in heading | Share the store |
| `link_label` | text | Link label | Store link |
| `share_url` | url | Link to share |  |
| `email_subject` | text | Email subject | A shade worth trying |
| `fine_print` | text | Fine print |  |
| `image` | image_picker | Main image |  |
| `image_2` | image_picker | Small image |  |
| `inset_caption` | text | Small image caption |  |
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

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
