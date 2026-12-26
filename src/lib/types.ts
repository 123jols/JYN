export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];
export type World = "earth" | "stars" | "both";

export type Shot = { src: string; alt: string; kind: "garment" | "photo"; zoom?: { x: number; y: number; scale: number } };
export type Colour = {
  id: string;
  name: string;
  hex: string;
  /** First shot is the main view, second is the reverse side. */
  shots: Shot[];
  soldOut: Size[];
  /** Shopify variant id per size, present only when Shopify is connected. */
  variantIds?: Partial<Record<Size, string>>;
};
export type Product = {
  handle: string;
  name: string;
  price: number;
  collection: string;
  category: "graphic-tee" | "essential";
  description: string;
  details: string[];
  colours: Colour[];
  isNew: boolean;
  /** Higher is newer. */
  order: number;
};
export type Collection = { handle: string; name: string; tagline: string; world: World; intro: string };
export type Line = { key: string; handle: string; colour: string; size: Size; qty: number };
export type Commerce = { mode: "demo" | "shopify"; products: Product[] };
