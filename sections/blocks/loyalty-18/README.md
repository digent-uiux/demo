# Loyalty 18 - Rewards

Standalone Shopify OS 2.0 section ported 1:1 from the Blocko design system variant `loyalty-18` (look: the Velmae preset,
as on the website demo). It runs in any theme: drop the files in, then add **Loyalty 18 - Rewards** in the Theme Editor.

## Files

- `sections/blko-loyalty-18.liquid`
- `assets/blko-loyalty-18.css`
- `assets/blko-loyalty-18.js`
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
2. Theme Editor → Add section → **Loyalty 18 - Rewards**.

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
| `heading` | text | Hero heading | Beauty rewards |
| `intro` | text | Hero description |  |
| `rate` | text | Earning rate (optional) |  |
| `show_photos` | checkbox | Show photo tiles | True |
| `hero_image` | image_picker | Hero image |  |
| `earn_note` | text | Ways to earn note (optional) |  |
| `catalogue_note` | text | Rewards catalogue note (optional) |  |
| `referral_image` | image_picker | Referral image |  |
| `referral_url` | url | Referral link |  |
| `hero_tile_2` | image_picker | Hero tile 2 |  |
| `hero_tile_3` | image_picker | Hero tile 3 |  |
| `hero_tile_4` | image_picker | Hero tile 4 |  |
| `show_steps_image` | checkbox | Show steps image | True |
| `steps_image` | image_picker | How it works photo |  |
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

### Block `step` (How it works step)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |
| `symbol` | select | Icon | account |

### Block `earn` (Earning option)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |
| `value` | text | Points (optional) |  |
| `symbol` | select | Icon | bag |
| `url` | url | Optional link |  |

### Block `perk` (Member perks)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |

### Block `tier` (Member tier)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `threshold` | text | Threshold (optional) |  |
| `text` | richtext | Perks |  |
| `featured` | checkbox | Highlight this tier | False |
| `multiplier` | text | Points per dollar |  |
| `birthday` | checkbox | Birthday points | False |
| `shipping` | checkbox | Standard shipping perk | False |
| `early_access` | checkbox | Early shade access | False |
| `gift` | checkbox | Full-size gift | False |

### Block `reward` (Reward)

| id | type | label | default |
|---|---|---|---|
| `product` | product | Product |  |
| `image` | image_picker | Image (optional) |  |
| `title` | text | Heading (optional) |  |
| `note` | text | Details (optional) |  |
| `cost` | text | Points needed (optional) |  |

### Block `referral` (Referral band)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |
| `give` | text | Friend's offer (optional) |  |
| `get` | text | Your offer (optional) |  |

### Block `faq` (FAQ)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |
| `topic` | select | Question topic | Membership |

### Block `join` (Final account invitation)

| id | type | label | default |
|---|---|---|---|
| `title` | text | Heading |  |
| `text` | richtext | Details |  |

- Points and tier show only for signed-in customers whose account has the metafields rewards.points and rewards.tier (set by your rewards app). Nothing is shown otherwise.
- A rewards app block replaces that balance and shows in the tiers band. Ways to earn, tiers and rewards come only from the blocks you add.
- Photo tiles without an image show store product photos.

## Apps

Add an app's block to this section's app slot (Theme Editor, Add block, Apps) to use the app's own widget inside this layout: the heading and layout stay, and this block's own picker hides, so a shopper never sees two. With the app's widget left auto-inserted elsewhere on the page, turn that off in the app's settings instead; the app's discounts still apply at checkout.
