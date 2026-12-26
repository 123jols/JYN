import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Logo } from "@/components/icons";
import type { LineupItem } from "@/components/Lineup";
import { ProductGrid } from "@/components/ProductCard";
import { Worlds } from "@/components/Worlds";
import { Zodiac } from "@/components/Zodiac";
import { getCommerce } from "@/lib/commerce";

/** Garments in the hero, in order: product handle and colour. */
const lineup: [string, string][] = [
  ["pisces-capricorn-tee", "black"], ["adventure-awaits-oversized-tee", "white"], ["gemini-vintage-black-tee", "black"], ["adventure-awaits-forest-tee", "forest"], ["gemini-oversized-tee", "ivory"],
  ["adventure-awaits-oversized-tee", "black"], ["pisces-capricorn-tee", "white"], ["adventure-awaits-washed-tee", "charcoal"], ["gemini-oversized-tee", "white"], ["jyn-essential-logo-tee", "black"],
];

export default async function Home() {
  const { products } = await getCommerce();
  let items: LineupItem[] = lineup.flatMap(([h, c]) => {
    const p = products.find((x) => x.handle === h);
    const k = p?.colours.find((x) => x.id === c);
    return p && k ? [{ href: `/products/${h}?colour=${c}`, name: `${p.name}, ${k.name}`, price: p.price, shots: [k.shots[0], k.shots[1] ?? k.shots[0]] as LineupItem["shots"] }] : [];
  });
  if (!items.length) items = products.slice(0, 10).map((p) => ({ href: `/products/${p.handle}`, name: p.name, price: p.price, shots: [p.colours[0].shots[0], p.colours[0].shots[1] ?? p.colours[0].shots[0]] }));
  const latest = [...products].sort((a, b) => b.order - a.order).slice(0, 8);
  return (
    <>
      <div className="intro" aria-hidden><img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/scene/ridge.webp`} alt="" /><Logo /></div>
      <Hero items={items} />
      <section className="wrap relative z-10 md:-mt-10" aria-labelledby="new">
        <div className="mb-7 flex items-end justify-between gap-6 md:mb-10"><h2 id="new" className="display text-[clamp(1.75rem,4vw,3.25rem)]">New arrivals</h2><Link href="/shop" className="link-line shrink-0">View all</Link></div>
        <ProductGrid products={latest} />
      </section>
      <Worlds />
      <Zodiac />
      <section className="relative overflow-clip" aria-labelledby="look">
        <Link href="/lookbook" className="group relative block aspect-[4/5] md:aspect-[21/10]">
          <Image src="/lookbook/look-pass.webp" alt="Forest green Adventure Awaits tee above a moonlit ridge" fill sizes="100vw" className="object-cover object-[78%_50%] transition-transform duration-1000 ease-out group-hover:scale-[1.02]" />
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/85 to-transparent" />
          <span className="wrap absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 pb-10 md:pb-14"><span id="look" role="heading" aria-level={2} className="display text-[clamp(2.2rem,7vw,6rem)]">Lookbook 001</span><span className="btn btn-line">Open the lookbook</span></span>
        </Link>
      </section>
    </>
  );
}
