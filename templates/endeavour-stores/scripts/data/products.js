/* =========================================================
   Endeavour Stores — data/products.js
   The catalogue. To add or change a product, edit the
   PRODUCTS list below. Images live in images/products/.
   ========================================================= */
(function (ES) {
  "use strict";

  /** Departments shown in the menu, home page and shop filters. */
  ES.CATEGORIES = [
    { id: "Fashion", blurb: "Hoodies, dresses & more", img: "men-cozy-fleece-zip-up-hoodie-red.jpg" },
    { id: "Shoes", blurb: "Sneakers, sandals, formal", img: "running-shoes.jpg" },
    { id: "Accessories", blurb: "Watches, jewellery, bags", img: "gold-bracelets.jpg" },
    { id: "Home & Kitchen", blurb: "Cook, brew & relax", img: "coffeemaker-with-glass-carafe-black.jpg" },
    { id: "Groceries", blurb: "Pantry staples & fresh", img: "fruit-basket.jpg" },
    { id: "Ready Meals", blurb: "Hot food, delivered", img: "jollof-bowl.jpg" }
  ];

  const APPAREL = ["S", "M", "L", "XL", "XXL"];
  const SHOE = ["39", "40", "41", "42", "43", "44"];

  /*
   * Product fields:
   *   id, name, cat, price, old (was-price, optional), r (rating), n (review count),
   *   img, badge ("sale" | "new" | "hot" | "deal"), sizes, variants [{c, hex, img}], desc
   */
  ES.PRODUCTS = [
    // ---- Fashion ----
    { id: "fleece-hoodie", name: "Cozy Fleece Zip-Up Hoodie", cat: "Fashion", price: 189, old: 240, r: 4.5, n: 312, badge: "sale", sizes: APPAREL,
      img: "men-cozy-fleece-zip-up-hoodie-red.jpg",
      variants: [{ c: "Burgundy", hex: "#8e1b2b", img: "men-cozy-fleece-zip-up-hoodie-red.jpg" }, { c: "Black", hex: "#1d1d1f", img: "men-cozy-fleece-zip-up-hoodie-black.jpg" }],
      desc: "Brushed-back fleece with a full-length zip, kangaroo pocket and ribbed cuffs. Warm without the bulk." },
    { id: "bodycon-dress", name: "Gold-Trim Bodycon Dress", cat: "Fashion", price: 265, r: 4.5, n: 98, badge: "new", sizes: ["XS", "S", "M", "L"],
      img: "black-dress.jpg",
      desc: "A fitted little black dress with metallic gold piping and a keyhole neckline. Made for evenings out." },
    { id: "golf-polo", name: "Performance Golf Polo", cat: "Fashion", price: 120, r: 4.0, n: 156, sizes: APPAREL,
      img: "men-golf-polo-t-shirt-blue.jpg",
      variants: [{ c: "Blue", hex: "#2f5fa8", img: "men-golf-polo-t-shirt-blue.jpg" }, { c: "Black", hex: "#1d1d1f", img: "men-golf-polo-t-shirt-black.jpg" }, { c: "Red", hex: "#b3261e", img: "men-golf-polo-t-shirt-red.jpg" }],
      desc: "Moisture-wicking stretch fabric with a clean three-button placket. Smart enough for the office." },
    { id: "chinos", name: "Slim-Fit Stretch Chinos", cat: "Fashion", price: 175, r: 4.5, n: 204, sizes: ["30", "32", "34", "36", "38"],
      img: "men-chino-pants-beige.jpg",
      variants: [{ c: "Beige", hex: "#cdb898", img: "men-chino-pants-beige.jpg" }, { c: "Black", hex: "#1d1d1f", img: "men-chino-pants-black.jpg" }, { c: "Olive", hex: "#5b6a45", img: "men-chino-pants-green.jpg" }],
      desc: "Tailored slim fit in soft cotton twill with a touch of stretch for all-day comfort." },
    { id: "popover-hoodie", name: "Women’s Stretch Popover Hoodie", cat: "Fashion", price: 155, r: 4.5, n: 87, sizes: ["XS", "S", "M", "L", "XL"],
      img: "women-stretch-popover-hoodie-black.jpg",
      variants: [{ c: "Black", hex: "#1d1d1f", img: "women-stretch-popover-hoodie-black.jpg" }, { c: "Blue", hex: "#4a76b8", img: "women-stretch-popover-hoodie-blue.jpg" }, { c: "Grey", hex: "#9aa0a6", img: "women-stretch-popover-hoodie-gray.jpg" }],
      desc: "Lightweight half-zip popover with thumbholes — perfect for the gym or the weekend." },
    { id: "ripped-jeans", name: "Distressed Skinny Jeans", cat: "Fashion", price: 210, old: 260, r: 4.0, n: 142, badge: "sale", sizes: ["28", "30", "32", "34", "36"],
      img: "ripped-jeans.jpg",
      desc: "Mid-wash stretch denim with ripped knee detailing and a flattering skinny fit." },
    { id: "print-shirt", name: "Tropical Print Shirt", cat: "Fashion", price: 135, r: 4.0, n: 61, sizes: APPAREL,
      img: "print-shirt.jpg",
      desc: "Breathable short-sleeve shirt in a bold print, cut for warm days and relaxed nights." },
    { id: "straw-sunhat", name: "Wide-Brim Straw Sun Hat", cat: "Fashion", price: 85, r: 4.5, n: 73,
      img: "straw-sunhat.webp",
      desc: "Packable woven straw with a ribbon band. Shade and style for the beach or the market." },

    // ---- Shoes ----
    { id: "hightop-sneakers", name: "High-Top Leather Sneakers", cat: "Shoes", price: 520, r: 5.0, n: 421, badge: "hot", sizes: SHOE,
      img: "hightop-sneakers.jpg",
      desc: "Premium leather upper in sky blue and white with a cushioned sole. A street-style icon." },
    { id: "running-shoes", name: "Lightweight Running Shoes", cat: "Shoes", price: 340, old: 410, r: 4.5, n: 268, badge: "sale", sizes: SHOE,
      img: "running-shoes.jpg",
      desc: "Breathable mesh, responsive foam and a grippy outsole for road runs and daily wear." },
    { id: "oxford-shoes", name: "Classic Leather Oxfords", cat: "Shoes", price: 450, r: 4.5, n: 119, sizes: SHOE,
      img: "oxford-shoes.jpg",
      desc: "Hand-finished leather lace-ups with a leather sole. The finishing touch for formal wear." },
    { id: "heel-sandals", name: "Strappy Block-Heel Sandals", cat: "Shoes", price: 245, r: 4.0, n: 66, sizes: ["36", "37", "38", "39", "40", "41"],
      img: "heel-sandals.jpg",
      desc: "Comfortable block heel with an adjustable ankle strap. Dress up or down." },
    { id: "leather-sandals", name: "Handmade Leather Sandals", cat: "Shoes", price: 160, r: 4.5, n: 188, sizes: SHOE,
      img: "leather-sandals.jpg",
      desc: "Locally crafted genuine leather sandals with a cushioned footbed." },
    { id: "knit-sneakers", name: "Knit Athletic Sneakers", cat: "Shoes", price: 230, r: 4.0, n: 97, sizes: SHOE,
      img: "knit-athletic-sneakers-gray.jpg",
      desc: "Sock-like knit upper that flexes with every step. Slip on and go." },

    // ---- Accessories ----
    { id: "chrono-watch", name: "Chronograph Steel Watch", cat: "Accessories", price: 649, old: 899, r: 4.5, n: 356, badge: "deal",
      img: "smartwatch.jpg",
      desc: "Rose-gold case, sapphire-blue dial with three sub-dials and a solid steel bracelet. Water resistant to 30m." },
    { id: "gold-bangles", name: "Gold-Plated Bangle Set", cat: "Accessories", price: 199, r: 4.5, n: 142,
      img: "gold-bracelets.jpg",
      desc: "A stackable set of polished gold-plated bangles. Tarnish resistant and gift-ready." },
    { id: "navigator-sunglasses", name: "Navigator Sunglasses", cat: "Accessories", price: 140, r: 4.0, n: 88,
      img: "men-navigator-sunglasses-brown.jpg",
      variants: [{ c: "Brown", hex: "#7a5230", img: "men-navigator-sunglasses-brown.jpg" }, { c: "Silver", hex: "#b9bec4", img: "men-navigator-sunglasses-silver.jpg" }],
      desc: "Metal frame with UV400-protected lenses and comfortable adjustable nose pads." },
    { id: "beaded-necklace", name: "Handcrafted Beaded Necklace", cat: "Accessories", price: 95, r: 5.0, n: 64, badge: "new",
      img: "beaded-necklace.jpg",
      desc: "Vibrant beads strung by local artisans. Each piece is one of a kind." },
    { id: "stud-earrings", name: "Sky Flower Stud Earrings", cat: "Accessories", price: 75, r: 4.5, n: 51,
      img: "sky-flower-stud-earrings.webp",
      desc: "Delicate floral studs with sparkling stones. Hypoallergenic posts." },
    { id: "backpack", name: "Everyday Laptop Backpack", cat: "Accessories", price: 210, r: 4.5, n: 233,
      img: "backpack.jpg",
      desc: "Padded 15.6\" laptop sleeve, water-resistant fabric and plenty of organiser pockets." },
    { id: "perfume", name: "Eau de Parfum, 50ml", cat: "Accessories", price: 320, r: 4.5, n: 109,
      img: "perfume.jpg",
      desc: "A warm, long-lasting fragrance with notes of amber, vanilla and soft woods." },
    { id: "umbrella", name: "Windproof Travel Umbrella", cat: "Accessories", price: 65, r: 4.0, n: 92,
      img: "umbrella.jpg",
      desc: "Auto open/close compact umbrella with a reinforced frame for rainy-season gusts." },

    // ---- Home & Kitchen ----
    { id: "coffee-maker", name: "Drip Coffee Maker, 12-Cup", cat: "Home & Kitchen", price: 389, r: 4.5, n: 147,
      img: "coffeemaker-with-glass-carafe-black.jpg",
      desc: "Programmable brewer with a glass carafe and keep-warm plate. Wake up to fresh coffee." },
    { id: "blender", name: "Countertop Blender, 2L", cat: "Home & Kitchen", price: 299, old: 360, r: 4.0, n: 201, badge: "sale",
      img: "countertop-blender-64-oz.jpg",
      desc: "Powerful 1000W motor and stainless blades for smoothies, soups and sauces." },
    { id: "glass-kettle", name: "Glass Electric Kettle, 1.7L", cat: "Home & Kitchen", price: 185, r: 4.5, n: 176,
      img: "glass-kettle.webp",
      desc: "Boils fast with blue LED illumination, auto shut-off and boil-dry protection." },
    { id: "cookware-set", name: "Non-Stick Cookware Set, 15pc", cat: "Home & Kitchen", price: 690, old: 820, r: 4.5, n: 98, badge: "sale",
      img: "non-stick-cooking-set-15-pieces.webp",
      desc: "Pots, pans and utensils with an easy-clean non-stick coating. Gas and electric compatible." },
    { id: "toaster", name: "2-Slot Toaster", cat: "Home & Kitchen", price: 160, r: 4.0, n: 83,
      img: "black-2-slot-toaster.jpg",
      desc: "Six browning settings, defrost and reheat functions, with a removable crumb tray." },
    { id: "duvet-set", name: "Duvet Cover Set", cat: "Home & Kitchen", price: 240, r: 4.5, n: 67,
      img: "duvet-cover-set-blue-twin.jpg",
      variants: [{ c: "Blue", hex: "#5b7fa6", img: "duvet-cover-set-blue-twin.jpg" }, { c: "Red", hex: "#a8323a", img: "duvet-cover-set-red-twin.jpg" }],
      desc: "Soft microfibre duvet cover with matching pillowcases. Breathable and easy care." },
    { id: "towel-set", name: "Luxury Towel Set, 6pc", cat: "Home & Kitchen", price: 210, r: 5.0, n: 58,
      img: "luxury-tower-set-6-piece.jpg",
      desc: "Plush, absorbent 100% cotton bath, hand and face towels." },
    { id: "mixing-bowls", name: "Floral Mixing Bowl Set", cat: "Home & Kitchen", price: 120, r: 4.5, n: 44,
      img: "floral-mixing-bowl-set.jpg",
      desc: "Nesting bowls with a pretty floral print — for baking, serving and storing." },

    // ---- Groceries ----
    { id: "premium-rice", name: "Premium Silky Rice, 30kg", cat: "Groceries", price: 720, r: 4.5, n: 312, badge: "hot",
      img: "rice-jd-gold.jpg",
      desc: "Long-grain, fragrant rice that cooks up fluffy every time. Great value bulk bag." },
    { id: "sunflower-oil", name: "Pure Sunflower Oil, 5L", cat: "Groceries", price: 165, r: 4.5, n: 140,
      img: "sunflower-oil.jpg",
      desc: "Light, cholesterol-free cooking oil for frying, baking and salads." },
    { id: "fruit-basket", name: "Fresh Fruit Gift Basket", cat: "Groceries", price: 180, r: 5.0, n: 77,
      img: "fruit-basket.jpg",
      desc: "Seasonal apples, mangoes, bananas, oranges and grapes in a woven basket." },
    { id: "drinks-pack", name: "Assorted Drinks Pack", cat: "Groceries", price: 95, r: 4.0, n: 120,
      img: "drinks-pack.jpg",
      desc: "A mixed pack of chilled soft drinks — ideal for parties and the office fridge." },
    { id: "green-pepper", name: "Fresh Green Peppers, 1kg", cat: "Groceries", price: 35, r: 4.5, n: 39,
      img: "green-pepper.jpg",
      desc: "Crisp, farm-fresh bell peppers sourced from local growers." },

    // ---- Ready Meals ----
    { id: "jollof-bowl", name: "Grilled Chicken Jollof Bowl", cat: "Ready Meals", price: 85, r: 5.0, n: 512, badge: "hot",
      img: "jollof-bowl.jpg",
      desc: "Smoky party jollof, flame-grilled chicken and fresh salad. Cooked to order." },
    { id: "chicken-rice", name: "Chicken Fried Rice", cat: "Ready Meals", price: 70, r: 4.5, n: 288,
      img: "chicken-rice.jpg",
      desc: "Wok-fried rice with vegetables and tender chicken, served with shito on the side." },
    { id: "beef-burger", name: "Classic Beef Burger", cat: "Ready Meals", price: 65, r: 4.5, n: 196,
      img: "burger.jpg",
      desc: "Juicy grilled beef patty, cheese, lettuce and tomato in a toasted brioche bun." }
  ];

  // Keep the original order for "Featured" sorting.
  ES.PRODUCTS.forEach(function (p, i) { p.order = i; });

  /** Quick lookup: ES.byId["golf-polo"] */
  ES.byId = Object.fromEntries(ES.PRODUCTS.map(function (p) { return [p.id, p]; }));

  /** Full path to a product image file. */
  ES.productImg = function (file) {
    return ES.url("images/products/" + file);
  };

  /** Number of products in each department. */
  ES.countByCategory = function () {
    const counts = {};
    ES.PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    return counts;
  };
})(window.ES);
