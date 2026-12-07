# Contact 65 - Pro application

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `contact-65` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Pro application** in the Theme Editor.

## Files

- `sections/blko-contact-65.liquid`
- `assets/blko-contact-65.css`
- `assets/blko-contact-65.js`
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
2. Theme Editor → Add section → **Pro application**.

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
| `scheme` | select | Colour scheme | espresso |
| `anchor` | text | Section anchor | apply |
| `heading` | text | Heading | Apply |
| `text` | richtext | Text |  |
| `requirements_heading` | text | Requirements heading | What we ask for |
| `questions_heading` | text | Questions heading | Questions |
| `form_heading` | text | Form heading | Your details |
| `form_name` | text | Form name in the message | Pro application |
| `role_label` | text | Role field label | Your work |
| `roles` | text | Role choices | Makeup artist, Esthetician, Salon or spa, Other |
| `message_label` | text | Message label | Tell us about your work |
| `consent` | text | Consent line |  |
| `submit_label` | text | Button label | Send application |
| `success` | text | Success message | Thanks. Your application has been sent. |
| `note` | text | Note under the button |  |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `requirement` (Requirement)

| id | type | label | default |
|---|---|---|---|
| `text` | text | Text |  |

### Block `question` (Question)

| id | type | label | default |
|---|---|---|---|
| `question` | text | Question |  |
| `answer` | richtext | Answer |  |

### Block `@app` (app blocks)

(none)

- The form posts to Shopify's contact form: applications arrive in the store's contact email, with the role, city, portfolio and consent as extra fields.
- After sending, the page reloads at the form with the success message, or with Shopify's error list when a field is missing or invalid.
- An app block in this section replaces the form.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
