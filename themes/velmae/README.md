# Velmae

A complete Shopify Online Store 2.0 theme for a shade-first beauty brand: skin tints, concealers, cheek and lip colour and
the prep that goes under them. Warm porcelain, sand and espresso palette, Libre Caslon Display for headings, Rethink Sans for text.

Live preview: https://blocko.ai/themes/velmae/

## Pages

Home, collection (filters, sort, depth bar), sets collection, product (shade buy box, prep and set variants, finish on
three skin depths, ingredients, how to use, questions, reviews app slot, pairings, sticky shade bar), cart, search,
blog, article, about, contact, FAQ, shade finder, shades guide, what's in it, wishlist, rewards, refer a friend, refill,
store locator, order tracking, accessibility, legal, account pages, gift card, password and 404.

Store features: shade chips on product cards, cart drawer with a free shipping bar and an optional free gift, quick
view, predictive search, wishlist (saved on the device), sign-up popup and cookie bar.

## Install

1. **Back up first.** In Online Store > Themes, duplicate your current theme so you can roll back.
2. **With the Shopify CLI:**
   `shopify theme push --path themes/velmae --store <your-store>.myshopify.com --unpublished`
3. **With Sidekick or an AI agent:** use the Velmae prompt on https://blocko.ai/themes/velmae/. It installs the theme
   as a new unpublished theme and sets your brand name, logo, colours, products and shades through the theme settings.
4. Preview the new theme, then publish it yourself.

## Set up in Shopify admin

- **Colours:** Theme settings > Colors has three schemes (porcelain, sand, espresso). Each section picks one.
- **Shades:** products with a Shade or Colour option show shade chips (native option swatches come first). Theme settings > Design tokens > Shade colors
  maps each shade name to a colour ("01 Fair Cool = #f1d9c9", one per line).
- **Products:** pick your products in each section; a blank picker shows the store's own products.
- **Free shipping and gift:** the cart drawer and cart page each have a free shipping minimum (0 hides the bar) and an
  optional gift product. Create the matching automatic discount so the gift costs $0; the theme never changes prices.
- **Ratings and reviews:** stars show only when a reviews app writes `reviews.rating` and `reviews.rating_count`.
- **Rewards, refill, referral:** these pages have app slots and stay empty until you install a matching app.
- **Images and video:** the theme ships demo photos and video posters. Replace them with your own in the Theme Editor.

## Licence

Theme code by Blocko. Demo photos are for the preview only; use your own product photography in your store.
