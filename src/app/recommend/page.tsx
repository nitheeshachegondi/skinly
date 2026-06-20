"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { getLivePrice } from "@/lib/priceEngine";
import ProductCard from "@/components/ProductCard";
import { Sparkles, Loader2 } from "lucide-react";

const examplePrompts = [
  "I keep getting pimples on my chin",
  "My skin gets really tan in the sun",
  "My scalp is always flaky",
  "My skin feels tight and flaky in winter",
];

export default function RecommendPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    matchedConcern: string;
    reasoning: string;
    products: Product[];
  } | null>(null);

  async function handleSubmit(text?: string) {
    const concern = (text ?? input).trim();
    if (!concern) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concern }),
      });
      const data = await res.json();

      if (!res.ok) {
        const errMsg = data.error ?? "Something went wrong.";
        setError(errMsg);

        // Track recommendation failure (API error)
        if (typeof window !== "undefined" && window.pendo) {
          pendo.track("recommendation_failed", {
            concern_text: concern,
            error_message: errMsg.substring(0, 200),
            error_type: "api_error",
          });
        }
        return;
      }

      setResult(data);

      // Track successful AI recommendation
      if (typeof window !== "undefined" && window.pendo) {
        pendo.track("recommendation_generated", {
          concern_text: concern,
          matched_concern: data.matchedConcern ?? "",
          products_returned_count: data.products?.length ?? 0,
          product_ids: (data.products ?? []).map((p: Product) => p.id).join(","),
          reasoning: (data.reasoning ?? "").substring(0, 200),
          used_example_prompt: examplePrompts.includes(concern),
        });
      }
    } catch {
      setError("Couldn't reach the recommendation engine. Try again.");

      // Track recommendation failure (network/parse error)
      if (typeof window !== "undefined" && window.pendo) {
        pendo.track("recommendation_failed", {
          concern_text: concern,
          error_message: "Couldn't reach the recommendation engine.",
          error_type: "network_error",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
      <p className="label-text text-xs text-clay mb-4">Find my match</p>
      <h1 className="font-display text-3xl sm:text-5xl text-ink leading-tight">
        What&apos;s going on with your skin or hair today?
      </h1>
      <p className="mt-4 text-ink-soft text-base leading-relaxed">
        Describe it however feels natural — we&apos;ll match it to products that actually address it,
        not just whatever&apos;s trending.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="mt-8"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. I feel like I'm getting pimples near my jawline lately"
          rows={3}
          className="w-full rounded-2xl border border-line bg-card p-4 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-clay/40 focus:border-clay resize-none text-base"
        />
        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => {
                  setInput(p);
                  handleSubmit(p);
                }}
                className="label-text text-[10px] rounded-full border border-line px-3 py-1.5 text-ink-soft hover:border-clay hover:text-clay transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm font-medium hover:bg-clay-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {loading ? "Matching..." : "Find products for this"}
        </button>
      </form>

      {error && (
        <div className="mt-8 rounded-xl border border-clay/30 bg-clay/5 p-4 text-sm text-clay-dark">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-12">
          <div className="border-t border-line pt-8">
            <p className="label-text text-xs text-sage mb-2">We understood this as</p>
            <p className="font-display text-2xl text-ink">{result.matchedConcern}</p>
            {result.reasoning && (
              <p className="mt-2 text-ink-soft text-sm leading-relaxed">{result.reasoning}</p>
            )}
          </div>

          {result.products.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {result.products.map((product) => (
                <ProductCard key={product.id} product={product} livePrice={getLivePrice(product)} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-ink-soft">
              Nothing in our shelf directly addresses this yet. Try describing it a different way, or
              browse the full shelf.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
