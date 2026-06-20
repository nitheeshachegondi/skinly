"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { products, allConcerns, Concern } from "@/data/products";
import { getLivePrice } from "@/lib/priceEngine";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Concern | "all">("all");
  const [livePrices, setLivePrices] = useState<Record<string, ReturnType<typeof getLivePrice>>>({});

  useEffect(() => {
    const prices: Record<string, ReturnType<typeof getLivePrice>> = {};
    products.forEach((p) => {
      prices[p.id] = getLivePrice(p);
    });
    setLivePrices(prices);
  }, []);

  const filtered =
    activeFilter === "all" ? products : products.filter((p) => p.concerns.includes(activeFilter));

  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <p className="label-text text-xs text-clay mb-4">The shelf, read honestly</p>
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink max-w-3xl">
            Skincare that tells you{" "}
            <em className="not-italic text-clay">what&apos;s actually in it</em>, and lets you know{" "}
            <em className="not-italic text-sage">when it&apos;s worth buying</em>.
          </h1>
          <p className="mt-6 text-ink-soft max-w-xl text-base sm:text-lg leading-relaxed">
            Describe a concern, get matched to real products with full ingredient lists. Add to cart,
            and we&apos;ll tell you the moment the price actually drops.
          </p>
          <Link
            href="/recommend"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm font-medium hover:bg-clay-dark transition-colors"
          >
            <Sparkles size={16} />
            Tell us what&apos;s going on
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={`shrink-0 rounded-full px-4 py-2 label-text text-xs transition-colors border ${
              activeFilter === "all"
                ? "bg-ink text-paper border-ink"
                : "bg-card text-ink-soft border-line hover:border-ink"
            }`}
          >
            All products
          </button>
          {allConcerns.map((c) => (
            <button
              key={c.value}
              onClick={() => setActiveFilter(c.value)}
              className={`shrink-0 rounded-full px-4 py-2 label-text text-xs transition-colors border ${
                activeFilter === c.value
                  ? "bg-ink text-paper border-ink"
                  : "bg-card text-ink-soft border-line hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-10 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((product) =>
            livePrices[product.id] ? (
              <ProductCard key={product.id} product={product} livePrice={livePrices[product.id]} />
            ) : null
          )}
        </div>
        {filtered.length === 0 && (
          <p className="text-ink-soft text-center py-20">Nothing here yet for that concern.</p>
        )}
      </section>
    </div>
  );
}
