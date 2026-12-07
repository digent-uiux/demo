# Events 06 - Upcoming dates

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `events-06` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Upcoming dates** in the Theme Editor.

## Files

- `sections/blko-events-06.liquid`
- `assets/blko-events-06.css`
- `assets/blko-events-06.js`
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
2. Theme Editor → Add section → **Upcoming dates**.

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
| `heading` | text | Heading | Upcoming |
| `book_label` | text | Book button | Book a spot |
| `waitlist_label` | text | Full event button | Join the waitlist |
| `empty_heading` | text | No events heading | No dates right now |
| `empty_text` | textarea | No events text | New dates go to our email list first. |
| `empty_city_text` | text | No events in a city | Nothing in this city yet. |
| `notify_label` | text | Notify link label | Get an email |
| `notify_link` | url | Notify link |  |
| `show_form` | checkbox | Show booking form | True |
| `form_heading` | text | Heading | Book a spot |
| `form_text` | textarea | Text |  |
| `submit_label` | text | Submit label | Send request |
| `form_note` | text | Note under the button |  |
| `success_text` | text | Sent message | Sent. We'll confirm by email. |
| `tokens` | select | Colors, fonts, corners | theme |
| `color_scheme` | text | Color scheme id | scheme-1 |
| `theme_values` | checkbox | Use the fonts and corners below | False |
| `heading_font` | font_picker | Heading font | assistant_n4 |
| `body_font` | font_picker | Body font | assistant_n4 |
| `radius_button` | range | Button corners | 8 |
| `radius_card` | range | Card and image corners | 8 |
| `padding_top` | range | Top padding | 0 |
| `padding_bottom` | range | Bottom padding | 0 |

### Block `event` (Event)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Title | Event |
| `date` | text | Date |  |
| `time` | text | Time |  |
| `kind` | select | Type | session |
| `venue` | text | Venue |  |
| `city` | text | City |  |
| `text` | textarea | Description |  |
| `status` | select | Spots | open |
| `link` | url | Booking link |  |
| `image` | image_picker | Image |  |

- Add one Event block per date. Enter the date as YYYY-MM-DD: once the date has passed, the event moves to "Past events" by itself.
- Cities become filter chips when the upcoming events list two or more.
- Book buttons fill in the booking form's event; requests arrive as contact form emails. Give an event a booking link to send people to another service instead.
