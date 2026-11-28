import { products } from "./catalog.ts";

export function readLocation(hash: string) {
  const [rawPage, query = ""] = hash.replace(/^#/, "").split("?");
  if (rawPage === "enquiry") return { page: "contact", section: "" };
  if (rawPage === "occasions") return { page: "home", section: "categories" };
  return { page: rawPage || "home", section: new URLSearchParams(query).get("section") || "" };
}
export function decodeCollection(value: string) {
  try { return decodeURIComponent(value); } catch { return null; }
}
const normalize = (value: string) => value.toLowerCase().replace(/×/g, "x").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export function searchProducts(query: string) {
  const value = query.trim();
  if (!value) return products;
  const budget = value.match(/^under\s*(?:₹|rs\.?\s*)?\s*([\d,]+)$/i);
  if (budget) return products.filter(product => product.price < Number(budget[1].replace(/,/g, "")));
  const words = normalize(value).split(/\s+/);
  return products.filter(product => {
    const text = normalize(`${product.name} ${product.collection} ${product.contents.join(" ")} Diwali festive`);
    return words.every(word => text.includes(word));
  });
}
export function readSavedGifts(raw: string | null): string[] {
  try {
    const values: unknown = JSON.parse(raw || "[]");
    return Array.isArray(values) ? [...new Set(values.filter((value): value is string => typeof value === "string" && products.some(product => product.id === value)))] : [];
  } catch { return []; }
}
