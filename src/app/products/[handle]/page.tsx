import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { collections } from "@/content/catalog";
import { site } from "@/content/site";
import { getCommerce, getProduct } from "@/lib/commerce";
import { soldOut } from "@/lib/shop";
type P = { params: Promise<{ handle: string }> };
export const generateStaticParams = async () => (await getCommerce()).products.map((p) => ({ handle: p.handle }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getProduct((await params).handle);
  return p ? { title: p.name, description: p.description, alternates: { canonical: `/products/${p.handle}` } } : {};
}
export default async function ProductPage({ params }: P) {
  const { handle } = await params;
  const p = await getProduct(handle);
  if (!p) notFound();
  const abs = (u: string) => site.url + u;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, brand: { "@type": "Brand", name: "JYN" }, image: p.colours.map((c) => abs(c.shots[0].src)), offers: { "@type": "Offer", priceCurrency: "PHP", price: p.price, url: abs(`/products/${p.handle}`), availability: `https://schema.org/${soldOut(p) ? "OutOfStock" : "InStock"}` } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ProductView key={handle} product={p} collectionName={collections.find((c) => c.handle === p.collection)?.name ?? "Shop"} />
    </>
  );
}
