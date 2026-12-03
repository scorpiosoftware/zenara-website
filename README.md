# Zenara | زينارا — Website Demo

Front-end only (HTML / CSS / JS) site for Zenara, 100% natural beauty care from Lebanon. No backend and **no prices**: customers fill an order bag saved in the browser, then send the order to WhatsApp, where the price and delivery are confirmed personally.

The site is bilingual. The **العربية / English** button in the header switches the language and flips the layout to right-to-left. The choice is remembered, and `?lang=ar` or `?lang=en` in any link forces a language.

## Pages

- `index.html` — landing page: hero, featured carousel, trending showcase (best sellers / new arrivals / back soon), shop by ingredient, gift set feature, categories and shop preview, how ordering works, story, reviews, FAQ and contact
- `shop.html` — full catalogue with filters: search, category, ingredient, skin type, collection (best sellers / new), rating, sorting, active filter chips, grid density and "load more"

Shop filters are kept in the URL, so links can open the shop already filtered, e.g.
`shop.html?cat=soap`, `shop.html?ing=olive,laurel`, `shop.html?tag=new&sort=newest`, `shop.html?cat=lips&lang=ar`.

## How ordering works

1. **Add to bag**: from a product card, or from quick view with a quantity.
2. **Continue**: the customer enters name, phone and area (required), plus optional address and notes. These details are remembered for next time.
3. **Send order on WhatsApp**: opens `wa.me/96170623272` with a ready-written message in the customer's language that lists each product and its quantity, and the delivery details. It has no prices.
4. A confirmation screen lets the customer reopen WhatsApp, start a new order or keep the bag.

## Files

- `common.js` — shared by both pages: settings (`CONFIG`), product data (`PRODUCTS`, `CATEGORIES`, `INGREDIENTS`, `CONCERNS`), English/Arabic text (`I18N`), product illustrations, product cards, the order bag with WhatsApp checkout, quick view, header and footer
- `home.js` — landing page only (also its own text and placeholder reviews)
- `shop.js` — shop page filters (also its own text)
- `styles.css` — all styles, including RTL and mobile
- `zenara-logo.jpg` — logo

## Editing

- **WhatsApp number, Instagram and phone:** `CONFIG` at the top of `common.js`
- **Products:** `PRODUCTS` in `common.js`. Each product has an English and an Arabic name and description, plus ingredients, skin types and flags:
  - `best` adds the "Best seller" badge, `isNew` the "New" badge, and `featured` puts the product in the home carousel
  - `added` is a number where higher means newer
- **Product images:** put the original photo in `images/` (e.g. `p-3.jpg`) and add `image: 'images/p-3.jpg'` to the product. Photos are shown uncropped; cards are portrait (4:5), the same shape as Instagram posts. HEIC photos from an iPhone don't display in most browsers, so convert them first, e.g. `ffmpeg -i photo.heic photo.jpg`. Products without an image, or whose file is missing, show a drawn SVG illustration from `art: { shape, color }`, where the shape is one of `bar`, `bottle`, `dropper`, `jar`, `tube` or `box`. Products with photos are shown first in the home page carousel.
- **Text:** in `I18N` (`common.js`), with page-specific text at the top of `home.js` and `shop.js`

Open `index.html` in a browser to run it.

## Content

The catalogue holds Zenara's 7 real products, photos `images/p-1.jpg` to `p-7.jpg`. Each product's description, benefit list and closing line are copied from its Instagram caption. The Loban Alzakar Serum's caption has no benefit list, so its benefits come from the product poster. The "📩 DM us to order yours" line is left out because the website orders through WhatsApp. The Arabic versions are translations and should be checked, except "سيروم لبان الذكر", which is on the product label.

Some content stays hidden until real data is added:

- **Ratings and badges:** add `rating`/`reviews` for stars and `best`/`isNew` for badges. The "Trending now" section and the matching shop filters appear once products have badges.
- **Skin types:** add `concern` to a product to show the skin type filter.
- **Customer reviews:** add entries to `REVIEWS` in `home.js` to show the reviews section.
- **Gift sets:** add a product with `cat: 'sets'` and `includes: [...]` to show the gift set feature.

