"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Sparkles } from "lucide-react";

export default function Nav() {
  const { items, unreadAlertCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight text-ink">
          Skinly
        </Link>

        <nav className="hidden sm:flex items-center gap-7 label-text text-xs text-ink-soft">
          <Link href="/" className="hover:text-clay transition-colors">
            Shelf
          </Link>
          <Link href="/recommend" className="hover:text-clay transition-colors flex items-center gap-1.5">
            <Sparkles size={13} />
            Find my match
          </Link>
        </nav>

        <Link
          href="/cart"
          className="relative flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink hover:border-clay transition-colors"
        >
          <ShoppingBag size={16} />
          <span className="label-text text-xs">{items.length}</span>
          {unreadAlertCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber text-[10px] font-semibold text-ink">
              {unreadAlertCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
