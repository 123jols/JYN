import { SIZES, type Colour, type Line, type Product, type Size } from "./types";

export const peso = (n: number) => `₱${n.toLocaleString("en-PH", { maximumFractionDigits: 2 })}`;
export const soldOut = (p: Product) => p.colours.every((c) => c.soldOut.length === SIZES.length);
export const inStock = (c: Colour, s: Size) => !c.soldOut.includes(s);

export type Filled = Line & { product: Product; colourData: Colour };
export const fill = (lines: Line[], products: Product[]): Filled[] =>
  lines.flatMap((l) => {
    const product = products.find((p) => p.handle === l.handle);
    const colourData = product?.colours.find((c) => c.id === l.colour);
    return product && colourData ? [{ ...l, product, colourData }] : [];
  });
export const subtotal = (f: Filled[]) => f.reduce((n, l) => n + l.product.price * l.qty, 0);

export type Filters = { collection: string[]; size: string[]; colour: string[]; category: string[]; max: number | null; stock: boolean; sort: string };
export const readFilters = (q: URLSearchParams): Filters => {
  const list = (k: string) => q.get(k)?.split(",").filter(Boolean) ?? [];
  const max = Number(q.get("max"));
  return { collection: list("collection"), size: list("size"), colour: list("colour"), category: list("category"), max: max > 0 ? max : null, stock: q.get("stock") === "1", sort: q.get("sort") ?? "newest" };
};
export function applyFilters(products: Product[], f: Filters) {
  const any = (want: string[], has: (v: string) => boolean) => !want.length || want.some(has);
  const out = products.filter(
    (p) =>
      any(f.collection, (v) => p.collection === v) &&
      any(f.category, (v) => p.category === v) &&
      (!f.max || p.price <= f.max) &&
      // Size, colour and stock must hold for the same colourway.
      p.colours.some(
        (c) =>
          (!f.colour.length || f.colour.includes(c.id)) &&
          any(f.size, (s) => inStock(c, s as Size)) &&
          (!f.stock || c.soldOut.length < SIZES.length),
      ),
  );
  const by: Record<string, (a: Product, b: Product) => number> = { newest: (a, b) => b.order - a.order, "price-asc": (a, b) => a.price - b.price || b.order - a.order, "price-desc": (a, b) => b.price - a.price || b.order - a.order };
  return out.sort(by[f.sort] ?? by.newest);
}
export function searchProducts(products: Product[], term: string) {
  const words = term.toLowerCase().normalize("NFKD").split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const text = [p.name, p.collection, p.category, p.description, ...p.colours.map((c) => c.name)].join(" ").toLowerCase().replace(/-/g, " ");
    return words.every((w) => text.includes(w));
  });
}
