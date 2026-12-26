import type { MetadataRoute } from "next";
import { collections } from "@/content/catalog";
import { site } from "@/content/site";
import { getCommerce } from "@/lib/commerce";
export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCommerce();
  return ["", "/shop", "/new-arrivals", "/collections", "/lookbook", "/about", "/contact", "/size-guide", "/shipping", "/returns", "/faq", "/privacy", "/terms", ...collections.map((c) => `/collections/${c.handle}`), ...products.map((p) => `/products/${p.handle}`)].map((p) => ({ url: site.url + p }));
}
