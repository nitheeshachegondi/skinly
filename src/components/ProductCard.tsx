"use client";

import Link from "next/link";
import { Product } from "@/data/products";
import IngredientLabel from "./IngredientLabel";
import { Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
  livePrice: { price: number; mrp: number; droppedJustNow: boolean; percentOff: number };
}

export default function ProductCard({ product, livePrice }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col rounded-2xl border border-line bg-card overflow-hidden hover:border-clay/60 hover:shadow-[0_4px_24px_-8px_rgba(31,27,22,0.12)] transition-all"
    >
      <div
        className="relative h-40 flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${product.imageHue}22, ${product.imageHue}08)`,
        }}
      >
        <div
          className="h-20 w-14 rounded-md border-2 opacity-90 group-hover:scale-105 transition-transform"
          style={{ borderColor: product.imageHue, backgroundColor: `${product.imageHue}15` }}
        />
        {livePrice.droppedJustNow && (
          <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-amber px-2.5 py-1 label-text text-[10px] text-ink">
            <Sparkles size={11} />
            Price dropped
          </span>
        )}
        <span className="absolute top-3 right-3 label-text text-[10px] text-ink-soft bg-paper/80 px-2 py-1 rounded-full border border-line">
          {product.category}
        </span>
      </div>

      <div className="flex flex-col gap-2 p-4 flex-1">
        <div>
          <p className="label-text text-[10px] text-ink-soft">{product.brand}</p>
          <h3 className="font-display text-lg leading-snug text-ink mt-0.5">{product.name}</h3>
        </div>

        <IngredientLabel
          ingredients={product.keyIngredients.map((k) => k.name)}
          highlight={product.keyIngredients.map((k) => k.name)}
          compact
        />

        <div className="mt-auto pt-3 flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl text-ink">₹{livePrice.price}</span>
            {livePrice.mrp > livePrice.price && (
              <span className="text-xs text-ink-soft line-through">₹{livePrice.mrp}</span>
            )}
          </div>
          {livePrice.percentOff > 0 && (
            <span className="text-xs font-medium text-sage">{livePrice.percentOff}% off</span>
          )}
        </div>
      </div>
    </Link>
  );
}
