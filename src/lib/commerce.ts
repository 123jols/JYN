import "server-only";
import { cache } from "react";
import { products as samples } from "@/content/catalog";
import { SIZES, type Commerce, type Colour, type Product, type Size } from "./types";

/* The commerce adapter. Local sample data by default, Shopify when both variables are set.
   Setup steps: docs/SHOPIFY.md */
const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_TOKEN;
const version = process.env.SHOPIFY_API_VERSION || "2026-10";
export const shopifyEnabled = Boolean(domain && token);

async function storefront<T>(query: string, variables: object, revalidate: number | false = false): Promise<T> {
  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Shopify-Storefront-Private-Token": token! },
    body: JSON.stringify({ query, variables }),
    ...(revalidate === false ? { cache: "no-store" as const } : { next: { revalidate, tags: ["products"] } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`Shopify request failed (${res.status}): ${JSON.stringify(json.errors ?? "")}`);
  return json.data as T;
}

type SNode = {
  handle: string; title: string; description: string; tags: string[]; productType: string;
  priceRange: { minVariantPrice: { amount: string } };
  collections: { nodes: { handle: string }[] };
  variants: { nodes: { id: string; availableForSale: boolean; selectedOptions: { name: string; value: string }[]; image: { url: string; altText: string | null } | null }[] };
  images: { nodes: { url: string; altText: string | null }[] };
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Products that match a sample handle keep the local cut-out imagery; new ones use Shopify images. */
export function fromShopify(node: SNode, order: number): Product {
  const local = samples.find((p) => p.handle === node.handle);
  const colours = new Map<string, Colour>();
  for (const v of node.variants.nodes) {
    const opt = (n: RegExp) => v.selectedOptions.find((o) => n.test(o.name))?.value;
    const name = opt(/colou?r/i) ?? "Default";
    const size = opt(/size/i)?.toUpperCase() as Size | undefined;
    const match = local?.colours.find((c) => c.name.toLowerCase() === name.toLowerCase() || c.id === slug(name));
    const c: Colour = colours.get(name) ?? {
      id: match?.id ?? slug(name), name, hex: match?.hex ?? "#91918c", soldOut: [...SIZES], variantIds: {},
      shots: match?.shots ?? [...(v.image ? [v.image] : []), ...node.images.nodes].map((i) => ({ src: i.url, alt: i.altText ?? `${node.title}, ${name}`, kind: "photo" as const })),
    };
    if (size && SIZES.includes(size)) {
      c.variantIds![size] = v.id;
      if (v.availableForSale) c.soldOut = c.soldOut.filter((s) => s !== size);
    }
    colours.set(name, c);
  }
  return {
    handle: node.handle, name: node.title, price: Number(node.priceRange.minVariantPrice.amount),
    collection: node.collections.nodes[0]?.handle ?? local?.collection ?? "originals",
    category: /essential/i.test(node.productType) ? "essential" : "graphic-tee",
    description: node.description, details: local?.details ?? [], colours: [...colours.values()],
    isNew: node.tags.includes("new"), order,
  };
}

const PRODUCTS = `query($n:Int!){products(first:$n,sortKey:CREATED_AT,reverse:true){nodes{handle title description tags productType
priceRange{minVariantPrice{amount}} collections(first:1){nodes{handle}} images(first:8){nodes{url altText}}
variants(first:100){nodes{id availableForSale selectedOptions{name value} image{url altText}}}}}}`;

export const getCommerce = cache(async (): Promise<Commerce> => {
  if (!shopifyEnabled) return { mode: "demo", products: samples };
  const d = await storefront<{ products: { nodes: SNode[] } }>(PRODUCTS, { n: 100 }, 300);
  return { mode: "shopify", products: d.products.nodes.map((n, i) => fromShopify(n, d.products.nodes.length - i)) };
});

export const getProduct = async (handle: string) => (await getCommerce()).products.find((p) => p.handle === handle);

/** Creates a Shopify cart and returns its hosted checkout address. */
export async function createCheckout(lines: { merchandiseId: string; quantity: number }[], discountCodes: string[]) {
  const d = await storefront<{ cartCreate: { cart: { checkoutUrl: string } | null; userErrors: { message: string }[] } }>(
    `mutation($input:CartInput!){cartCreate(input:$input){cart{checkoutUrl} userErrors{message}}}`,
    { input: { lines, discountCodes, buyerIdentity: { countryCode: "PH" } } },
  );
  if (!d.cartCreate.cart) throw new Error(d.cartCreate.userErrors.map((e) => e.message).join("; ") || "Cart not created");
  return d.cartCreate.cart.checkoutUrl;
}
