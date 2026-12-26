import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/ShopBrowser";
import { collections } from "@/content/catalog";
import { getCommerce } from "@/lib/commerce";
type P = { params: Promise<{ handle: string }> };
export const generateStaticParams = () => collections.map((c) => ({ handle: c.handle }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { handle } = await params;
  const c = collections.find((x) => x.handle === handle);
  return c ? { title: c.name, description: `${c.tagline} ${c.intro}` } : {};
}

export default async function CollectionPage({ params }: P) {
  const { handle } = await params;
  const c = collections.find((x) => x.handle === handle);
  if (!c) notFound();
  const { products } = await getCommerce();
  const list = products.filter((p) => p.collection === handle);
  const stars = c.world === "stars";
  const next = collections[(collections.indexOf(c) + 1) % collections.length];
  return (
    <>
      <header className={`relative isolate flex min-h-[74svh] items-end overflow-clip pb-12 md:min-h-[82svh] md:pb-16 ${stars ? "bg-linear-to-b from-celestial to-obsidian" : "bg-linear-to-b from-[#17505f] to-obsidian"}`}>
        <Image src="/scene/stars.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-80" />
        {stars ? (
          <div className="absolute inset-x-0 top-[13%] -z-10 mx-auto w-[min(118vw,54rem)] max-md:-ml-[9vw]"><Image src="/scene/sculpture.webp" alt="" width={1320} height={930} priority sizes="(min-width: 900px) 54rem, 118vw" /></div>
        ) : (<>
          <Image src="/scene/ridge.webp" alt="" width={2048} height={768} priority sizes="100vw" className="absolute bottom-[18%] -z-10 w-full min-w-[60rem] opacity-80" />
          <Image src="/scene/camp.webp" alt="" width={2400} height={800} priority sizes="100vw" className="absolute bottom-0 left-1/2 -z-10 w-full min-w-[74rem] -translate-x-1/2 max-md:-translate-x-[36%]" /></>)}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-obsidian via-obsidian/60 to-transparent" />
        <div className="wrap"><h1 className="display text-[clamp(2.1rem,9vw,8rem)]">{c.name}</h1><p className="mt-4 font-type text-xl">{c.tagline}</p><p className="mt-2 max-w-[48ch] text-ivory/80">{c.intro}</p></div>
      </header>
      <div className="pt-6"><Suspense fallback={<div className="min-h-screen" />}><ShopBrowser products={list} hideCollection /></Suspense></div>
      <div className="wrap border-t border-ivory/20 py-14"><p className="text-ivory/65">Next collection</p><Link href={`/collections/${next.handle}`} className="display mt-2 inline-block text-[clamp(1.6rem,5vw,4rem)]">{next.name}</Link></div>
    </>
  );
}
