# Endeavour Stores

An online store for fashion, footwear, home goods, groceries and hot meals, with prices in Ghana cedis.
It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## How to open it

Unzip the folder and double-click `index.html`. You can also upload the whole folder to any web host.

## Folder structure

```
endeavour-stores/
├── index.html              Home page (keep it at the top level for hosting)
├── pages/                  The other pages
│   ├── shop.html           Full catalogue (filters, search, sort)
│   ├── cart.html           Cart with order summary
│   ├── checkout.html       Delivery details and payment choice (demo)
│   ├── wishlist.html       Saved products
│   └── contact.html        Contact details, message form and FAQ
├── styles/
│   ├── main.css            The only stylesheet the pages link; it imports the rest
│   ├── base.css            Colours, fonts, light/dark themes, buttons
│   ├── layout.css          Header, navigation, page banners, footer
│   ├── components.css      Product cards, cart lines, drawers, pop-ups, toast
│   ├── home.css            Home-page sections
│   ├── pages.css           Cart, checkout, wishlist and contact pages
│   └── responsive.css      Tablet and phone layouts
├── scripts/
│   ├── core/utils.js       Shared helpers (links, money format, storage, events)
│   ├── core/icons.js       The icons, drawn so they follow light/dark mode
│   ├── data/products.js    THE CATALOGUE: edit products and prices here
│   ├── services/cart.js    Add, remove and total the cart
│   ├── services/wishlist.js Saved items
│   ├── services/theme.js   Light/dark mode
│   ├── components/         Header, footer, product card, cart drawer, quick view, pop-ups, toast
│   ├── pages/              One script for each page (home, shop, cart, checkout, wishlist, contact)
│   └── main.js             Starts the site; always loaded last
├── images/
│   ├── products/           Product photos
│   └── ratings/            Star-rating images
└── icons/                  Icon set, the WhatsApp icon and the favicon
```

## Common changes

- **Add or edit a product:** open `scripts/data/products.js`. Put the photo in
  `images/products/` and copy an existing product entry.
- **Change colours:** edit the variables at the top of `styles/base.css`.
- **Change contact details:** edit `scripts/components/footer.js` and `pages/contact.html`.
- **Add a new page:** copy one of the files in `pages/`, change `data-page`, and add
  a matching script in `scripts/pages/`.

## Notes

- Checkout is a demo and takes no real payment.
- The cart and wishlist are saved only in each visitor's own browser.
