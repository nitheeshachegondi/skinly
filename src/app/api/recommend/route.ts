import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { products } from "@/data/products";

export async function POST(req: NextRequest) {
  try {
    const { concern } = await req.json();

    if (!concern || typeof concern !== "string" || concern.trim().length === 0) {
      return NextResponse.json({ error: "Tell us what's going on with your skin or hair." }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Recommendation engine isn't configured yet. Add GROQ_API_KEY to your environment." },
        { status: 500 }
      );
    }

    const groq = new Groq({ apiKey });

    const catalogForPrompt = products.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      concerns: p.concerns,
      skinTypes: p.skinTypes,
      keyIngredients: p.keyIngredients.map((k) => k.name),
    }));

    const systemPrompt = `You are a skincare and personal-care matching assistant for an app called Skinly.
A user will describe a concern in plain language (it may be casual, vague, or misspelled).
Match it against the provided product catalog and return the most relevant products.

Rules:
- Only return product IDs that exist in the catalog provided.
- Return at most 4 products, ordered by relevance.
- If nothing in the catalog is genuinely relevant, return an empty array rather than forcing a bad match.
- Respond with ONLY valid JSON, no markdown, no preamble, in this exact shape:
{"matchedConcern": "short label for what you understood the concern to be", "productIds": ["id1", "id2"], "reasoning": "one sentence on why these were chosen"}

Catalog:
${JSON.stringify(catalogForPrompt)}`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: concern },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const cleaned = raw.replace(/```json|```/g, "").trim();

    let parsed: { matchedConcern?: string; productIds?: string[]; reasoning?: string };
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({ error: "Couldn't understand that. Try describing it differently." }, { status: 500 });
    }

    const matchedProducts = (parsed.productIds ?? [])
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    return NextResponse.json({
      matchedConcern: parsed.matchedConcern ?? concern,
      reasoning: parsed.reasoning ?? "",
      products: matchedProducts,
    });
  } catch (err) {
    console.error("Recommendation error:", err);
    return NextResponse.json({ error: "Something went wrong getting your recommendations." }, { status: 500 });
  }
}
