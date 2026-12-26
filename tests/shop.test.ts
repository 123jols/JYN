import { beforeEach, describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { collections, products } from "@/content/catalog";
import { looks } from "@/content/looks";
import { signs } from "@/content/zodiac";
import { addressSchema } from "@/lib/address";
import { fromShopify } from "@/lib/commerce";
import { applyFilters, fill, readFilters, searchProducts, subtotal } from "@/lib/shop";
import { MAX_QTY, useShop } from "@/lib/store";

const filter = (q: string) => applyFilters(products, readFilters(new URLSearchParams(q))).map((p) => p.handle);
describe("catalogue", () => {
  it("has a file for every image and valid references", () => {
    for (const s of [...products.flatMap((p) => p.colours.flatMap((c) => c.shots)), ...looks]) expect(existsSync(`public${s.src}`), s.src).toBe(true);
    for (const h of [...products.map((p) => p.collection), ...signs.flatMap((s) => s.collection ?? [])]) expect(collections.some((c) => c.handle === h)).toBe(true);
    for (const x of looks.flatMap((l) => l.spots)) expect(products.find((p) => p.handle === x.handle)?.colours.some((c) => c.id === x.colour)).toBe(true);
    for (const s of signs) for (const [a, b] of s.lines) expect(s.stars[a] && s.stars[b]).toBeTruthy();
  });
});
describe("filters and search", () => {
  it("combines filters on the same colourway", () => {
    expect(filter("collection=gemini&size=XS")).toEqual(["gemini-oversized-tee"]);
    expect(filter("colour=ivory&stock=1")).toEqual(["gemini-oversized-tee"]); // heavyweight ivory is sold out
    const priced = products.map((p, i) => ({ ...p, price: 500 - i * 50 }));
    expect(applyFilters(priced, readFilters(new URLSearchParams("max=200&sort=price-asc"))).map((p) => p.price)).toEqual([150, 200]);
  });
  it("matches every word", () => { expect(searchProducts(products, "forest adventure").map((p) => p.handle)).toContain("adventure-awaits-forest-tee"); expect(searchProducts(products, "forest zzz")).toEqual([]); });
});
describe("bag", () => {
  beforeEach(() => useShop.setState({ lines: [] }));
  it("merges duplicates, caps quantity and merges on edit", () => {
    const { add, edit } = useShop.getState();
    add("gemini-oversized-tee", "ivory", "M", 6); add("gemini-oversized-tee", "ivory", "M", 6); expect(useShop.getState().lines).toMatchObject([{ qty: MAX_QTY }]);
    add("gemini-oversized-tee", "ivory", "L"); edit("gemini-oversized-tee:ivory:M", "ivory", "L"); expect(useShop.getState().lines).toMatchObject([{ size: "L", qty: MAX_QTY }]);
    expect(subtotal(fill(useShop.getState().lines, products))).toBe(3590);
  });
});
describe("shopify mapping", () => {
  const node = (over = {}) => ({ handle: "gemini-oversized-tee", title: "Gemini Tee", description: "d", tags: ["new"], productType: "Tee", priceRange: { minVariantPrice: { amount: "950.0" } }, collections: { nodes: [{ handle: "gemini" }] }, images: { nodes: [{ url: "https://cdn.shopify.com/a.jpg", altText: null }] },
    variants: { nodes: [{ id: "v1", availableForSale: true, selectedOptions: [{ name: "Color", value: "Ivory" }, { name: "Size", value: "M" }], image: null }, { id: "v2", availableForSale: false, selectedOptions: [{ name: "Color", value: "Ivory" }, { name: "Size", value: "L" }], image: null }] }, ...over });
  it("uses Shopify price and stock with local imagery", () => { const p = fromShopify(node(), 1); expect(p.price).toBe(950); expect(p.colours[0].variantIds).toEqual({ M: "v1", L: "v2" }); expect(p.colours[0].soldOut).toEqual(["XS", "S", "L", "XL", "XXL"]); expect(p.colours[0].shots[0].src).toMatch(/gemini-ivory-back/); });
  it("falls back to Shopify images for new products", () => { expect(fromShopify(node({ handle: "leo-tee" }), 1).colours[0].shots[0].src).toMatch(/cdn\.shopify/); });
});
it("validates Philippine addresses", () => {
  const ok = { name: "Ana Cruz", phone: "0917 123 4567", street: "1 Mabini St", barangay: "Lahug", city: "Cebu City", province: "Cebu", postal: "6000" };
  expect(addressSchema.parse(ok).phone).toBe("09171234567"); expect(addressSchema.safeParse({ ...ok, phone: "123" }).success).toBe(false); expect(addressSchema.safeParse({ ...ok, province: "Texas" }).success).toBe(false);
});
