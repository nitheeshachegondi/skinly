export type Concern =
  | "acne"
  | "tan"
  | "dryness"
  | "sensitivity"
  | "oiliness"
  | "dullness"
  | "aging"
  | "sun-protection"
  | "body-dryness"
  | "hair-fall"
  | "dandruff"
  | "pigmentation";

export type Category =
  | "Cleanser"
  | "Sunscreen"
  | "Moisturizer"
  | "Serum"
  | "Body Care"
  | "Hair Care"
  | "Spot Treatment"
  | "Toner";

export interface PricePoint {
  date: string; // ISO date
  price: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  concerns: Concern[];
  basePrice: number; // current price, in INR
  mrp: number; // original/listed price for strikethrough
  description: string;
  howToUse: string;
  ingredients: string[];
  keyIngredients: { name: string; benefit: string }[];
  skinTypes: string[];
  imageHue: string; // for generated placeholder art, e.g. "#C1604A"
  priceHistory: PricePoint[];
}

const today = new Date();
function daysAgo(n: number) {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export const products: Product[] = [
  {
    id: "clearskin-niacinamide-serum",
    name: "Niacinamide 10% + Zinc 1% Serum",
    brand: "Bareform",
    category: "Serum",
    concerns: ["acne", "oiliness", "pigmentation"],
    basePrice: 549,
    mrp: 699,
    description:
      "A lightweight serum that controls excess oil and visibly reduces blemishes over time. Targets active breakouts and the marks they leave behind.",
    howToUse: "Apply 2-3 drops on clean skin, morning and night, before moisturizer. Patch test before first use.",
    ingredients: [
      "Aqua",
      "Niacinamide",
      "Zinc PCA",
      "Pentylene Glycol",
      "Tamarindus Indica Seed Gum",
      "Propanediol",
      "Glycerin",
      "Hyaluronic Acid",
      "Phenoxyethanol",
      "Disodium EDTA",
    ],
    keyIngredients: [
      { name: "Niacinamide", benefit: "Regulates oil production and fades dark spots" },
      { name: "Zinc PCA", benefit: "Calms active breakouts and controls shine" },
    ],
    skinTypes: ["Oily", "Combination", "Acne-prone"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 699 },
      { date: daysAgo(20), price: 699 },
      { date: daysAgo(10), price: 649 },
      { date: daysAgo(3), price: 549 },
    ],
  },
  {
    id: "saltwater-salicylic-cleanser",
    name: "Salicylic Acid 2% Face Wash",
    brand: "Tidewell",
    category: "Cleanser",
    concerns: ["acne", "oiliness"],
    basePrice: 329,
    mrp: 399,
    description:
      "A foaming cleanser that gets into clogged pores and clears out the gunk causing breakouts, without stripping the skin raw.",
    howToUse: "Massage onto wet face for 30-60 seconds, rinse. Use once daily, ideally at night.",
    ingredients: [
      "Aqua",
      "Salicylic Acid",
      "Cocamidopropyl Betaine",
      "Sodium Cocoyl Isethionate",
      "Glycerin",
      "Aloe Barbadensis Leaf Juice",
      "Panthenol",
      "Citric Acid",
      "Phenoxyethanol",
    ],
    keyIngredients: [
      { name: "Salicylic Acid", benefit: "Exfoliates inside the pore to clear blackheads and breakouts" },
      { name: "Panthenol", benefit: "Soothes irritation from active acids" },
    ],
    skinTypes: ["Oily", "Acne-prone"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 399 },
      { date: daysAgo(15), price: 399 },
      { date: daysAgo(5), price: 329 },
    ],
  },
  {
    id: "shieldray-spf50-gel",
    name: "Ultra Light SPF 50 PA++++ Gel",
    brand: "Shieldray",
    category: "Sunscreen",
    concerns: ["tan", "sun-protection", "pigmentation"],
    basePrice: 459,
    mrp: 549,
    description:
      "A weightless, no-white-cast sunscreen that actually feels good under makeup. Built for daily wear, not just beach days.",
    howToUse: "Apply generously as the last step of your morning routine. Reapply every 3-4 hours if outdoors.",
    ingredients: [
      "Aqua",
      "Ethylhexyl Methoxycinnamate",
      "Butyl Methoxydibenzoylmethane",
      "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine",
      "Niacinamide",
      "Glycerin",
      "Dimethicone",
      "Tocopherol",
      "Allantoin",
    ],
    keyIngredients: [
      { name: "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine", benefit: "Broad-spectrum UVA/UVB defense" },
      { name: "Niacinamide", benefit: "Helps prevent tan from settling into pigmentation" },
    ],
    skinTypes: ["All skin types"],
    imageHue: "#E8A33D",
    priceHistory: [
      { date: daysAgo(30), price: 549 },
      { date: daysAgo(22), price: 549 },
      { date: daysAgo(12), price: 499 },
      { date: daysAgo(2), price: 459 },
    ],
  },
  {
    id: "afterglow-tan-removal-pack",
    name: "De-Tan Clay Pack",
    brand: "Afterglow",
    category: "Body Care",
    concerns: ["tan", "dullness"],
    basePrice: 399,
    mrp: 499,
    description:
      "A clay-based pack for face and body that lifts surface tan and dead skin, leaving an even tone underneath.",
    howToUse: "Apply a thick layer, leave for 15 minutes until semi-dry, scrub off gently with damp hands. Use twice a week.",
    ingredients: [
      "Kaolin Clay",
      "Tomato Extract",
      "Papaya Extract",
      "Glycerin",
      "Aqua",
      "Lactic Acid",
      "Xanthan Gum",
      "Citric Acid",
    ],
    keyIngredients: [
      { name: "Lactic Acid", benefit: "Gently exfoliates tanned, dead surface skin" },
      { name: "Papaya Extract", benefit: "Natural enzymatic brightening" },
    ],
    skinTypes: ["All skin types"],
    imageHue: "#C1604A",
    priceHistory: [
      { date: daysAgo(30), price: 499 },
      { date: daysAgo(18), price: 459 },
      { date: daysAgo(6), price: 399 },
    ],
  },
  {
    id: "barrierup-ceramide-moisturizer",
    name: "Ceramide Barrier Repair Cream",
    brand: "Barrierup",
    category: "Moisturizer",
    concerns: ["dryness", "sensitivity"],
    basePrice: 599,
    mrp: 749,
    description:
      "A rich but fast-absorbing cream that rebuilds a compromised moisture barrier. Built for skin that's tight, flaky, or reactive.",
    howToUse: "Apply morning and night as the last step, on slightly damp skin for best absorption.",
    ingredients: [
      "Aqua",
      "Ceramide NP",
      "Ceramide AP",
      "Cholesterol",
      "Squalane",
      "Glycerin",
      "Shea Butter",
      "Dimethicone",
      "Panthenol",
      "Phenoxyethanol",
    ],
    keyIngredients: [
      { name: "Ceramide NP", benefit: "Rebuilds the skin barrier to lock in moisture" },
      { name: "Squalane", benefit: "Mimics skin's natural oils without clogging pores" },
    ],
    skinTypes: ["Dry", "Sensitive"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 749 },
      { date: daysAgo(20), price: 749 },
      { date: daysAgo(8), price: 599 },
    ],
  },
  {
    id: "purelist-fragrance-free-lotion",
    name: "Fragrance-Free Calming Lotion",
    brand: "Purelist",
    category: "Body Care",
    concerns: ["sensitivity", "dryness", "body-dryness"],
    basePrice: 379,
    mrp: 449,
    description:
      "A minimal-ingredient body lotion built for reactive skin. No fragrance, no dyes, no common irritants — just the basics done right.",
    howToUse: "Apply liberally after showering while skin is still damp. Safe for daily use, even on broken or irritated patches.",
    ingredients: [
      "Aqua",
      "Glycerin",
      "Caprylic/Capric Triglyceride",
      "Cetearyl Alcohol",
      "Colloidal Oatmeal",
      "Allantoin",
      "Panthenol",
      "Xanthan Gum",
      "Sodium Benzoate",
    ],
    keyIngredients: [
      { name: "Colloidal Oatmeal", benefit: "Calms itching and irritation" },
      { name: "Allantoin", benefit: "Soothes and softens rough patches" },
    ],
    skinTypes: ["Sensitive", "Dry"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 449 },
      { date: daysAgo(14), price: 419 },
      { date: daysAgo(4), price: 379 },
    ],
  },
  {
    id: "claymatte-pore-cleanser",
    name: "Charcoal Clay Pore Cleanser",
    brand: "Claymatte",
    category: "Cleanser",
    concerns: ["oiliness", "acne"],
    basePrice: 299,
    mrp: 349,
    description:
      "Draws out oil and impurities from deep in the pore without leaving skin feeling tight or squeaky.",
    howToUse: "Use on damp skin, massage for 30 seconds focusing on the T-zone, rinse with lukewarm water. Daily use, AM or PM.",
    ingredients: [
      "Aqua",
      "Kaolin Clay",
      "Activated Charcoal",
      "Cocamidopropyl Betaine",
      "Glycerin",
      "Salicylic Acid",
      "Aloe Barbadensis Leaf Extract",
      "Phenoxyethanol",
    ],
    keyIngredients: [
      { name: "Activated Charcoal", benefit: "Pulls out excess oil and trapped debris" },
      { name: "Kaolin Clay", benefit: "Mattifies without over-drying" },
    ],
    skinTypes: ["Oily", "Combination"],
    imageHue: "#1F1B16",
    priceHistory: [
      { date: daysAgo(30), price: 349 },
      { date: daysAgo(17), price: 349 },
      { date: daysAgo(7), price: 299 },
    ],
  },
  {
    id: "luminist-vitaminc-serum",
    name: "Vitamin C 15% Brightening Serum",
    brand: "Luminist",
    category: "Serum",
    concerns: ["dullness", "pigmentation", "aging"],
    basePrice: 699,
    mrp: 899,
    description:
      "A stabilized vitamin C formula that evens out tone and brings back the glow that pollution and sun exposure dull down.",
    howToUse: "Apply in the morning before sunscreen. Store away from direct sunlight to preserve potency.",
    ingredients: [
      "Aqua",
      "Ascorbic Acid",
      "Propanediol",
      "Ferulic Acid",
      "Vitamin E",
      "Hyaluronic Acid",
      "Glycerin",
      "Sodium Hyaluronate",
      "Citric Acid",
    ],
    keyIngredients: [
      { name: "Ascorbic Acid", benefit: "Brightens skin and fades dark spots" },
      { name: "Ferulic Acid", benefit: "Stabilizes vitamin C and boosts antioxidant power" },
    ],
    skinTypes: ["All skin types"],
    imageHue: "#E8A33D",
    priceHistory: [
      { date: daysAgo(30), price: 899 },
      { date: daysAgo(25), price: 899 },
      { date: daysAgo(11), price: 799 },
      { date: daysAgo(1), price: 699 },
    ],
  },
  {
    id: "rootcare-anti-hairfall-oil",
    name: "Redensifying Hair Oil",
    brand: "Rootcare",
    category: "Hair Care",
    concerns: ["hair-fall"],
    basePrice: 449,
    mrp: 549,
    description:
      "A pre-wash oil treatment that strengthens roots and reduces fall from breakage. Lightweight enough to not need three washes to get out.",
    howToUse: "Massage into scalp 30 minutes before shampoo, twice a week. Can be left in overnight for deeper conditioning.",
    ingredients: [
      "Cocos Nucifera (Coconut) Oil",
      "Ricinus Communis (Castor) Oil",
      "Caffeine",
      "Biotin",
      "Rosmarinus Officinalis (Rosemary) Leaf Extract",
      "Tocopherol",
      "Fragrance",
    ],
    keyIngredients: [
      { name: "Caffeine", benefit: "Stimulates blood flow to hair follicles" },
      { name: "Rosemary Leaf Extract", benefit: "Traditionally used to strengthen hair roots" },
    ],
    skinTypes: ["All hair types"],
    imageHue: "#C1604A",
    priceHistory: [
      { date: daysAgo(30), price: 549 },
      { date: daysAgo(19), price: 499 },
      { date: daysAgo(9), price: 449 },
    ],
  },
  {
    id: "scalpfirst-antidandruff-shampoo",
    name: "Anti-Dandruff Clarifying Shampoo",
    brand: "Scalpfirst",
    category: "Hair Care",
    concerns: ["dandruff"],
    basePrice: 329,
    mrp: 399,
    description:
      "A medicated shampoo that controls flaking and itch at the source, without leaving hair dry or stripped.",
    howToUse: "Lather into wet scalp, leave for 3-5 minutes, rinse thoroughly. Use 2-3 times a week.",
    ingredients: [
      "Aqua",
      "Zinc Pyrithione",
      "Sodium Laureth Sulfate",
      "Cocamidopropyl Betaine",
      "Climbazole",
      "Glycerin",
      "Panthenol",
      "Citric Acid",
    ],
    keyIngredients: [
      { name: "Zinc Pyrithione", benefit: "Clinically proven to reduce dandruff-causing yeast" },
      { name: "Climbazole", benefit: "Anti-fungal support for a flake-free scalp" },
    ],
    skinTypes: ["All hair types"],
    imageHue: "#1F1B16",
    priceHistory: [
      { date: daysAgo(30), price: 399 },
      { date: daysAgo(16), price: 399 },
      { date: daysAgo(6), price: 329 },
    ],
  },
  {
    id: "evenkeel-spot-corrector",
    name: "Targeted Blemish Spot Gel",
    brand: "Evenkeel",
    category: "Spot Treatment",
    concerns: ["acne"],
    basePrice: 249,
    mrp: 299,
    description:
      "A precise overnight gel for individual breakouts. Calms redness and reduces size by morning for most active spots.",
    howToUse: "Dab a small amount directly on the blemish at night, after cleansing. Avoid surrounding skin.",
    ingredients: [
      "Aqua",
      "Salicylic Acid",
      "Tea Tree Oil",
      "Niacinamide",
      "Centella Asiatica Extract",
      "Glycerin",
      "Carbomer",
      "Phenoxyethanol",
    ],
    keyIngredients: [
      { name: "Tea Tree Oil", benefit: "Natural antibacterial that targets breakout-causing bacteria" },
      { name: "Centella Asiatica", benefit: "Reduces redness and speeds healing" },
    ],
    skinTypes: ["Oily", "Acne-prone"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 299 },
      { date: daysAgo(20), price: 299 },
      { date: daysAgo(5), price: 249 },
    ],
  },
  {
    id: "softline-hydrating-toner",
    name: "Hyaluronic Hydration Toner",
    brand: "Softline",
    category: "Toner",
    concerns: ["dryness", "dullness"],
    basePrice: 379,
    mrp: 449,
    description:
      "A splash-on toner that preps skin to actually absorb the rest of your routine, instead of leaving everything sitting on top.",
    howToUse: "Pat onto clean skin with hands or a cotton pad before serum/moisturizer. Use morning and night.",
    ingredients: [
      "Aqua",
      "Hyaluronic Acid",
      "Sodium Hyaluronate",
      "Glycerin",
      "Panthenol",
      "Beta-Glucan",
      "Allantoin",
      "Citric Acid",
      "Phenoxyethanol",
    ],
    keyIngredients: [
      { name: "Sodium Hyaluronate", benefit: "Smaller molecule, penetrates deeper for lasting hydration" },
      { name: "Beta-Glucan", benefit: "Soothes while reinforcing the skin barrier" },
    ],
    skinTypes: ["Dry", "Dehydrated", "All skin types"],
    imageHue: "#6B7A5E",
    priceHistory: [
      { date: daysAgo(30), price: 449 },
      { date: daysAgo(21), price: 449 },
      { date: daysAgo(9), price: 419 },
      { date: daysAgo(2), price: 379 },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByConcern(concern: Concern): Product[] {
  return products.filter((p) => p.concerns.includes(concern));
}

export const allConcerns: { value: Concern; label: string }[] = [
  { value: "acne", label: "Acne & breakouts" },
  { value: "tan", label: "Tan" },
  { value: "dryness", label: "Dryness" },
  { value: "sensitivity", label: "Sensitivity" },
  { value: "oiliness", label: "Oiliness" },
  { value: "dullness", label: "Dullness" },
  { value: "aging", label: "Fine lines & aging" },
  { value: "sun-protection", label: "Sun protection" },
  { value: "body-dryness", label: "Body dryness" },
  { value: "hair-fall", label: "Hair fall" },
  { value: "dandruff", label: "Dandruff" },
  { value: "pigmentation", label: "Dark spots" },
];
