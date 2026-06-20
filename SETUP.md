# Skinly — Setup & Deploy

## What this is
A skincare/personal-care matching app:
- Tell it a concern ("getting pimples", "skin gets tan") → Groq-powered matching to real products
- Every product shows full ingredients, rendered like an actual label
- Add to cart → simulated price engine drops prices over time → you get an alert when it happens

## 1. Run it locally

```bash
unzip skinly.zip -d skinly
cd skinly
npm install
```

Create `.env.local` in the project root:
```
GROQ_API_KEY=your_key_here
```
Get a free key at https://console.groq.com/keys

```bash
npm run dev
```
Open http://localhost:3000

## 2. Deploy (fastest: Vercel)

```bash
npm install -g vercel
vercel
```
Follow the prompts. When asked for environment variables, add `GROQ_API_KEY`.
Or: push to GitHub, import the repo at vercel.com, add `GROQ_API_KEY` under
Project Settings → Environment Variables, then redeploy.

## 3. Install Novus.ai (required for hackathon eligibility)

1. Sign up at Novus.ai
2. Get their tracking snippet/script
3. Add it to `src/app/layout.tsx` inside the `<body>` tag (or `<head>`, depending
   on what their docs say)
4. Redeploy
5. Screenshot your Novus dashboard once it's tracking — that's your submission proof

## What's real vs. simulated
- **Real**: Groq API call for concern → product matching (live LLM call)
- **Real**: ingredient data (sourced from typical real-world skincare formulations)
- **Simulated**: the 30 products are a seeded catalog, not pulled from a live store
- **Simulated**: price drops are a deterministic engine seeded by product + hour,
  not scraped from real retailers — this is intentional (see project chat) since
  live scraping wasn't feasible in the timeframe, but it behaves identically to
  a real system for demo purposes

## Project structure
```
src/
  app/
    page.tsx              → homepage / shelf
    recommend/page.tsx     → concern-matching flow
    product/[id]/page.tsx  → product detail
    cart/page.tsx          → cart + price alerts
    api/recommend/route.ts → Groq API call
    api/prices/route.ts    → live price lookup
  components/
    Nav.tsx
    ProductCard.tsx
    IngredientLabel.tsx    → the recurring "label" motif
  context/
    CartContext.tsx        → cart state + price-drop alert logic
  data/
    products.ts             → the seeded catalog (edit here to add products)
  lib/
    priceEngine.ts          → simulated pricing logic
```

## If you want to add more products
Edit `src/data/products.ts` — copy an existing product object, change the
fields. The recommend flow and shelf page pick up new products automatically.
