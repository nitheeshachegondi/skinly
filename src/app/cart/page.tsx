"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { getProductById } from "@/data/products";
import { getLivePrice, LivePrice } from "@/lib/priceEngine";
import { getStoreLinks } from "@/lib/storeLinks";
import IngredientLabel from "@/components/IngredientLabel";
import { ArrowLeft, Bell, ExternalLink, Trash2, TrendingDown } from "lucide-react";

export default function CartPage() {
  const { items, alerts, removeFromCart, markAlertsRead } = useCart();
  const [livePrices, setLivePrices] = useState<Record<string, LivePrice>>({});

  useEffect(() => {
    markAlertsRead();
  }, [markAlertsRead]);

  useEffect(() => {
    const prices: Record<string, LivePrice> = {};
    items.forEach((item) => {
      const product = getProductById(item.productId);
      if (product) prices[item.productId] = getLivePrice(product);
    });
    setLivePrices(prices);
  }, [items]);

  const total = items.reduce((sum, item) => {
    const live = livePrices[item.productId];
    const product = getProductById(item.productId);
    return sum + (live?.price ?? product?.basePrice ?? 0);
  }, 0);

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-10 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 label-text text-xs text-ink-soft hover:text-clay transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        Back to shelf
      </Link>

      <h1 className="font-display text-3xl sm:text-4xl text-ink">Your cart</h1>
      <p className="mt-2 text-xs text-ink-soft/70">
        Prices and drops shown here are simulated for this demo. Tap a store link on any item to see
        and buy at the real, current price.
      </p>

      {alerts.length > 0 && (
        <div className="mt-6 rounded-2xl border border-amber/40 bg-amber-soft p-5">
          <p className="label-text text-xs text-ink flex items-center gap-1.5 mb-3">
            <Bell size={13} />
            Price alerts
          </p>
          <ul className="space-y-2">
            {alerts.slice(0, 5).map((alert) => (
              <li key={alert.id} className="flex items-center gap-2 text-sm text-ink">
                <TrendingDown size={15} className="text-clay shrink-0" />
                <span>
                  <span className="font-medium">{alert.productName}</span> dropped from{" "}
                  <span className="line-through text-ink-soft">₹{alert.oldPrice}</span> to{" "}
                  <span className="font-medium text-clay">₹{alert.newPrice}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-12 text-center py-16">
          <p className="text-ink-soft">Your cart is empty.</p>
          <Link
            href="/"
            className="mt-4 inline-block label-text text-xs text-clay hover:text-clay-dark transition-colors"
          >
            Browse the shelf →
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {items.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            const live = livePrices[item.productId];

            return (
              <div
                key={item.productId}
                className="flex gap-4 rounded-2xl border border-line bg-card p-4"
              >
                <div
                  className="h-20 w-16 rounded-lg shrink-0 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${product.imageHue}22, ${product.imageHue}08)`,
                  }}
                >
                  <div
                    className="h-10 w-7 rounded border-2"
                    style={{ borderColor: product.imageHue, backgroundColor: `${product.imageHue}15` }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <Link href={`/product/${product.id}`} className="font-display text-lg text-ink hover:text-clay transition-colors">
                    {product.name}
                  </Link>
                  <p className="label-text text-[10px] text-ink-soft mt-0.5">{product.brand}</p>
                  <IngredientLabel
                    ingredients={product.keyIngredients.map((k) => k.name)}
                    highlight={product.keyIngredients.map((k) => k.name)}
                    compact
                  />

                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-display text-lg text-ink">₹{live?.price ?? product.basePrice}</span>
                    {live && live.price < item.priceWhenAdded && (
                      <span className="text-xs text-sage font-medium">
                        ↓ from ₹{item.priceWhenAdded} when added
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {getStoreLinks(product).map((link) => (
                      <a
                        key={link.store}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[10px] label-text text-ink-soft hover:border-clay hover:text-clay transition-colors"
                      >
                        {link.store}
                        <ExternalLink size={10} />
                      </a>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="self-start text-ink-soft hover:text-clay transition-colors p-1"
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}

          <div className="border-t border-line pt-5 flex items-center justify-between">
            <span className="label-text text-xs text-ink-soft">Estimated total</span>
            <span className="font-display text-2xl text-ink">₹{total}</span>
          </div>
        </div>
      )}
    </div>
  );
}
