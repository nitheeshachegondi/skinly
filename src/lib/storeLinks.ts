import { Product } from "@/data/products";

export interface StoreLink {
  store: "Amazon" | "Flipkart" | "Myntra";
  url: string;
}

export function getStoreLinks(product: Product): StoreLink[] {
  const fullName = `${product.brand} ${product.name}`;
  const query = encodeURIComponent(fullName);
  const myntraSlug = fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return [
    { store: "Amazon", url: `https://www.amazon.in/s?k=${query}` },
    { store: "Flipkart", url: `https://www.flipkart.com/search?q=${query}` },
    { store: "Myntra", url: `https://www.myntra.com/${myntraSlug}?rawQuery=${query}` },
  ];
}
