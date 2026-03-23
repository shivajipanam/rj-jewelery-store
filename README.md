# RameshGems Store

React SPA for RameshGems — fine jewellery from Hyderabad.

## Pages

- **Home** — hero, category tiles, featured products, trust bar
- **Shop** (`/shop`) — product grid with category filter (Rings / Earrings / Pendants)
- **Product Detail** (`/product/:id`) — image gallery, qty picker, add to cart, related products
- **Cart** (`/cart`) — line items, qty update, order summary with free shipping threshold

## Stack

- React 18 + React Router 6
- Bootstrap 5 (layout/grid)
- Custom CSS (gold brand theme, no heavy UI library)
- Cart state via React Context + useReducer
- Static product data in `src/data/products.js`

## Local dev

```bash
npm install
npm start        # http://localhost:3000
```

## Deploy on Vercel

```bash
npm run build    # creates build/
```

Connect the repo to Vercel — it auto-detects Create React App.  
`vercel.json` handles SPA routing (all paths → index.html).

## Adding products

Edit `src/data/products.js` and drop images in `public/images/products/`.
