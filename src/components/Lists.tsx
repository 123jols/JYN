"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { fill, peso, searchProducts, subtotal } from "@/lib/shop";
import { useMounted, useShop, useUI } from "@/lib/store";
import { SIZES } from "@/lib/types";
import { BagLines } from "./BagLines";
import { Empty } from "./bits";
import { ProductCard, ProductGrid } from "./ProductCard";
import { useCommerce } from "./Providers";

const shopLinks = <><Link href="/collections/adventure-awaits" className="btn btn-solid">Explore Earth</Link><Link href="/collections/gemini" className="btn btn-line">Explore Stars</Link></>;

export function SearchResults() {
  const { products } = useCommerce(); const q = useSearchParams().get("q")?.trim() ?? ""; const open = useUI((s) => s.open); const remember = useShop((s) => s.search);
  const found = searchProducts(products, q);
  useEffect(() => { if (q) remember(q); }, [q, remember]);
  return <div className="wrap pb-28"><div className="mb-8 flex flex-wrap items-center justify-between gap-4"><p className="text-lg" role="status">{q ? `${found.length} ${found.length === 1 ? "result" : "results"} for “${q}”` : "Type a sign, a colour or a design."}</p><button className="btn btn-line" onClick={() => open("search")}>{q ? "Change search" : "Search"}</button></div>
    {found.length ? <ProductGrid products={found} priority={4} /> : q && <Empty title="No match" action={shopLinks}>Check the spelling, or try a broader word like “tee” or “black”.</Empty>}</div>;
}

export function Wishlist() {
  const { products } = useCommerce(); const mounted = useMounted(); const { wishlist, toggleWish, add } = useShop(); const { say, open } = useUI();
  if (!mounted) return <div className="min-h-[50vh]" />;
  const list = wishlist.flatMap((h) => products.find((p) => p.handle === h) ?? []);
  if (!list.length) return <div className="wrap pb-28"><Empty title="Nothing saved" action={shopLinks}>Tap the heart on any tee to keep it here. Your list stays on this device.</Empty></div>;
  return <ul className="wrap grid grid-cols-2 gap-x-3 gap-y-10 pb-28 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">{list.map((p) => (
    <li key={p.handle} className="min-w-0"><ProductCard product={p} />
      <label className="mt-2 block"><span className="sr-only">Move {p.name} to bag</span>
        <select className="field font-semibold" value="" onChange={(e) => { const [c, s] = e.target.value.split(":"); add(p.handle, c, s as (typeof SIZES)[number]); toggleWish(p.handle); say("Moved to bag"); open("bag"); }}>
          <option value="" disabled>Move to bag</option>{p.colours.map((c) => <optgroup key={c.id} label={c.name}>{SIZES.map((s) => <option key={s} value={`${c.id}:${s}`} disabled={c.soldOut.includes(s)}>{c.name}, {s}{c.soldOut.includes(s) ? " (sold out)" : ""}</option>)}</optgroup>)}
        </select></label></li>))}</ul>;
}

export function BagPage() {
  const { products } = useCommerce(); const mounted = useMounted(); const lines = fill(useShop((s) => s.lines), products);
  if (!mounted) return <div className="min-h-[50vh]" />;
  if (!lines.length) return <div className="wrap pb-28"><Empty title="Nothing packed yet" action={shopLinks}>Pick a side, Earth or Stars, and start there.</Empty></div>;
  return <div className="wrap grid gap-12 pb-28 lg:grid-cols-[1.6fr_1fr] lg:gap-20"><div className="border-y border-ivory/20"><BagLines lines={lines} /></div>
    <aside className="lg:sticky lg:top-28 lg:self-start"><h2 className="text-xl font-semibold">Summary</h2><p className="mt-4 flex justify-between text-lg"><span>Subtotal</span><span className="tabular-nums">{peso(subtotal(lines))}</span></p><p className="mt-1 text-ivory/70">Shipping and discount codes at checkout.</p><Link href="/checkout" className="btn btn-solid mt-6 w-full">Checkout</Link><Link href="/shop" className="btn btn-line mt-2 w-full">Continue shopping</Link></aside></div>;
}
