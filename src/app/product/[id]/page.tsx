"use client";

import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/data/products";
import { getLivePrice, LivePrice } from "@/lib/priceEngine";
import { getStoreLinks } from "@/lib/storeLinks";
import { useCart } from "@/context/CartContext";
import IngredientLabel from "@/components/IngredientLabel";
import { ArrowLeft, Check, ExternalLink, ShoppingBag, TrendingDown } from "lucide-react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addToCart, isInCart } = useCart();
  const [livePrice, setLivePrice] = useState<LivePrice | null>(null);

  useEffect(() => {
    if (product) setLivePrice(getLivePrice(product));
  }, [product]);

  if (!product) notFound();

  const inCart = isInCart(product.id);

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-10 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 label-text text-xs text-ink-soft hover:text-clay transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        Back to shelf
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10">
        <div
          className="h-72 md:h-full rounded-2xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${product.imageHue}22, ${product.imageHue}08)`,
          }}
        >
          <div
            className="h-32 w-24 rounded-md border-2"
            style={{ borderColor: product.imageHue, backgroundColor: `${product.imageHue}15` }}
          />
        </div>

        <div>
          <p className="label-text text-xs text-ink-soft">{product.brand}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-ink mt-1 leading-tight">{product.name}</h1>

          <div className="flex flex-wrap gap-2 mt-4">
            {product.skinTypes.map((t) => (
              <span
                key={t}
                className="label-text text-[10px] rounded-full border border-line px-3 py-1 text-ink-soft"
              >
                {t}
              </span>
            ))}
          </div>

          <p className="mt-5 text-ink-soft leading-relaxed">{product.description}</p>

          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-3xl text-ink">₹{livePrice?.price ?? product.basePrice}</span>
            {livePrice && livePrice.mrp > livePrice.price && (
              <span className="text-base text-ink-soft line-through mb-1">₹{livePrice.mrp}</span>
            )}
            {livePrice && livePrice.percentOff > 0 && (
              <span className="text-sm font-medium text-sage mb-1">{livePrice.percentOff}% off</span>
            )}
          </div>

          {livePrice?.droppedJustNow && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-amber font-medium">
              <TrendingDown size={15} />
              Price just dropped — good time to grab this
            </p>
          )}

          <button
            onClick={() => addToCart(product.id)}
            disabled={inCart}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm font-medium hover:bg-clay-dark transition-colors disabled:opacity-60 disabled:cursor-default"
          >
            {inCart ? <Check size={16} /> : <ShoppingBag size={16} />}
            {inCart ? "In your cart — we'll watch the price" : "Add to cart"}
          </button>

          <p className="mt-3 text-xs text-ink-soft/70">
            Prices on Skinly are simulated for this prototype and won&apos;t match checkout prices.
            Use the links below to buy from the actual store.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {getStoreLinks(product).map((link) => (
              <a
                key={link.store}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && window.pendo) {
                    pendo.track("store_link_clicked", {
                      product_id: product.id,
                      product_name: product.name,
                      brand: product.brand,
                      category: product.category,
                      store_name: link.store,
                      current_price: livePrice?.price ?? product.basePrice,
                      mrp: product.mrp,
                      percent_off: livePrice?.percentOff ?? 0,
                      source_page: "product_detail",
                    });
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-xs font-medium text-ink-soft hover:border-clay hover:text-clay transition-colors"
              >
                {link.store}
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-line pt-10">
        <div>
          <h2 className="label-text text-xs text-clay mb-3">How to use</h2>
          <p className="text-ink-soft leading-relaxed text-sm">{product.howToUse}</p>

          <h2 className="label-text text-xs text-clay mt-8 mb-3">Key ingredients</h2>
          <ul className="space-y-3">
            {product.keyIngredients.map((k) => (
              <li key={k.name} className="text-sm">
                <span className="font-medium text-ink">{k.name}</span>
                <span className="text-ink-soft"> — {k.benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="label-text text-xs text-clay mb-3">Full ingredient list</h2>
          <div className="rounded-xl border border-line bg-card p-4">
            <IngredientLabel
              ingredients={product.ingredients}
              highlight={product.keyIngredients.map((k) => k.name)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
