import { Product, products } from "@/data/products";

/**
 * Simulated price engine.
 *
 * Real scraping/live pricing APIs are out of scope for a fast build, so prices
 * are deterministically derived from each product's seeded `priceHistory`,
 * plus a small time-based drift so prices keep "moving" the longer the app
 * stays open. This is enough to power believable drop alerts without any
 * external dependency.
 */

export interface LivePrice {
  productId: string;
  price: number;
  mrp: number;
  previousPrice: number;
  droppedJustNow: boolean;
  percentOff: number;
}

// In-memory store so price drops feel consistent within a server lifetime.
const sessionDrops = new Map<string, number>();

function pseudoRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash % 1000) / 1000;
}

export function getLivePrice(product: Product): LivePrice {
  const history = product.priceHistory;
  const latestSeeded = history[history.length - 1].price;
  const previousSeeded = history.length > 1 ? history[history.length - 2].price : product.mrp;

  // Use a per-product, per-hour seed so price "ticks" without flickering on every render.
  const hourBucket = Math.floor(Date.now() / (1000 * 60 * 60));
  const seed = `${product.id}-${hourBucket}`;
  const roll = pseudoRandom(seed);

  let price = latestSeeded;
  let droppedJustNow = false;

  // ~30% chance per hour-bucket of an extra small drop, simulating a live deal engine.
  if (roll < 0.3) {
    const dropAmount = Math.round(latestSeeded * (0.04 + roll * 0.1));
    const sessionKey = `${product.id}-${hourBucket}`;
    if (!sessionDrops.has(sessionKey)) {
      sessionDrops.set(sessionKey, dropAmount);
    }
    const drop = sessionDrops.get(sessionKey)!;
    price = Math.max(latestSeeded - drop, Math.round(product.mrp * 0.55));
    droppedJustNow = drop > 0;
  }

  const percentOff = Math.round(((product.mrp - price) / product.mrp) * 100);

  return {
    productId: product.id,
    price,
    mrp: product.mrp,
    previousPrice: previousSeeded,
    droppedJustNow,
    percentOff,
  };
}

export function getAllLivePrices(): Record<string, LivePrice> {
  const result: Record<string, LivePrice> = {};
  for (const p of products) {
    result[p.id] = getLivePrice(p);
  }
  return result;
}
