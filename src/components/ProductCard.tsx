"use client";
import Link from "next/link";
import { useState } from "react";
import { inStock, peso, soldOut } from "@/lib/shop";
import { useMounted, useShop, useUI } from "@/lib/store";
import { SIZES, type Product, type Size } from "@/lib/types";
import { Icon } from "./icons";
import { Shot } from "./Shot";

export function WishButton({ product, className = "" }: { product: Product; className?: string }) {
  const mounted = useMounted();
  const on = useShop((s) => s.wishlist.includes(product.handle)) && mounted;
  const toggle = useShop((s) => s.toggleWish);
  const say = useUI((s) => s.say);
  return (
    <button aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${product.name} ${on ? "from" : "to"} wishlist`} className={className} onClick={() => { toggle(product.handle); say(on ? "Removed from wishlist" : "Saved to wishlist"); }}>
      <span key={String(on)} className={on ? "tick" : ""}><Icon name="heart" fill={on} /></span>
    </button>
  );
}

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const [ci, setCi] = useState(0);
  const [adding, setAdding] = useState(false);
  const add = useShop((s) => s.add);
  const { say, open } = useUI();
  const c = product.colours[ci];
  const gone = soldOut(product);
  const href = `/products/${product.handle}${ci ? `?colour=${c.id}` : ""}`;
  const sizes = "(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw";
  const pick = (s: Size) => { add(product.handle, c.id, s); setAdding(false); say(`${product.name}, ${s}, added to bag`); open("bag"); };
  return (
    <article className="group/card relative min-w-0">
      <div className="relative aspect-[4/5] overflow-clip rounded-[3px]">
        <Link href={href} aria-label={product.name} className="absolute inset-0" tabIndex={-1}>
          <Shot shot={c.shots[0]} sizes={sizes} priority={priority} className={gone ? "opacity-60" : ""} />
          {c.shots[1] && <Shot shot={c.shots[1]} sizes={sizes} className="opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover/card:opacity-100" />}
        </Link>
        {gone && <span className="absolute top-3 left-3 bg-obsidian px-2.5 py-1 text-xs font-semibold">Sold out</span>}
        <WishButton product={product} className="absolute top-1 right-1 grid size-11 place-items-center text-obsidian" />
        {!gone && (
          <div className="absolute inset-x-0 bottom-0 text-obsidian">
            <div className={`grid grid-cols-3 gap-px bg-obsidian/15 transition duration-200 sm:grid-cols-6 ${adding ? "" : "invisible translate-y-full"}`} role="group" aria-label={`Choose a size of ${product.name}`}>
              {SIZES.map((s) => { const ok = inStock(c, s); return <button key={s} disabled={!ok} aria-label={ok ? `Add size ${s}` : `Size ${s} sold out`} onClick={() => pick(s)} className="h-11 bg-ivory text-sm font-semibold transition-colors enabled:hover:bg-obsidian enabled:hover:text-ivory disabled:text-obsidian/35 disabled:line-through">{s}</button>; })}
            </div>
            <button onClick={() => setAdding(true)} aria-label={`Quick add ${product.name}`} className={`absolute right-1 bottom-1 grid size-11 place-items-center transition-opacity ${adding ? "invisible" : ""}`}><Icon name="plus" size={22} /></button>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-[0.9375rem] leading-snug font-semibold"><Link href={href}>{product.name}</Link></h3>
        <p className="text-[0.9375rem] text-ivory/75 tabular-nums">{peso(product.price)}</p>
        <div className="-ml-2.5 flex" role="group" aria-label={`Colours of ${product.name}`}>
          {product.colours.map((x, i) => (
            <button key={x.id} aria-label={x.name} aria-pressed={i === ci} onClick={() => { setCi(i); setAdding(false); }} className="grid size-9 place-items-center">
              <span className={`size-4 rounded-full border border-ivory/40 ${i === ci ? "outline outline-ivory outline-offset-[3px]" : ""}`} style={{ background: x.hex }} />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
export const ProductGrid = ({ products, priority = 0 }: { products: Product[]; priority?: number }) => (
  <ul className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 lg:gap-y-12">
    {products.map((p, i) => <li key={p.handle} className="min-w-0"><ProductCard product={p} priority={i < priority} /></li>)}
  </ul>
);
