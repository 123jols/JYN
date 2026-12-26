import type { Metadata } from "next";
import { PageHead } from "@/components/bits";
import { ProductGrid } from "@/components/ProductCard";
import { getCommerce } from "@/lib/commerce";
export const metadata: Metadata = { title: "New arrivals", description: "JYN Originals, Drop 001." };
export default async function New() {
  const { products } = await getCommerce();
  const fresh = products.filter((p) => p.isNew).sort((a, b) => b.order - a.order);
  return <><PageHead title="New arrivals">Drop 001. One camp, two faces and a sea-goat.</PageHead><div className="wrap pb-28"><ProductGrid products={fresh.length ? fresh : products.slice(0, 8)} priority={4} /></div></>;
}
