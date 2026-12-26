"use client";
import Link from "next/link";
import { inStock, peso, type Filled } from "@/lib/shop";
import { useShop } from "@/lib/store";
import { SIZES, type Size } from "@/lib/types";
import { Qty } from "./Qty";
import { Shot } from "./Shot";

export function BagLines({ lines, onNavigate }: { lines: Filled[]; onNavigate?: () => void }) {
  const { setQty, remove, edit } = useShop();
  const sel = "min-h-11 border-b border-ivory/35 bg-transparent pr-1 text-sm [&_option]:bg-midnight";
  return (
    <ul className="divide-y divide-ivory/15">
      {lines.map((l) => (
        <li key={l.key} className="grid grid-cols-[6rem_1fr] gap-4 py-5">
          <Link href={`/products/${l.handle}?colour=${l.colour}`} onClick={onNavigate} className="relative block aspect-[4/5]"><Shot shot={l.colourData.shots[0]} sizes="96px" /></Link>
          <div className="flex min-w-0 flex-col">
            <div className="flex justify-between gap-3">
              <Link href={`/products/${l.handle}?colour=${l.colour}`} onClick={onNavigate} className="font-semibold leading-snug">{l.product.name}</Link>
              <span className="tabular-nums">{peso(l.product.price * l.qty)}</span>
            </div>
            <div className="mt-1 flex flex-wrap gap-4">
              {l.product.colours.length > 1 ? (
                <select aria-label={`Colour of ${l.product.name}`} className={sel} value={l.colour} onChange={(e) => edit(l.key, e.target.value, l.size)}>
                  {l.product.colours.map((c) => <option key={c.id} value={c.id} disabled={!inStock(c, l.size)}>{c.name}</option>)}
                </select>
              ) : <span className="grid min-h-11 place-items-center text-sm text-ivory/70">{l.colourData.name}</span>}
              <select aria-label={`Size of ${l.product.name}`} className={sel} value={l.size} onChange={(e) => edit(l.key, l.colour, e.target.value as Size)}>
                {SIZES.map((s) => <option key={s} value={s} disabled={!inStock(l.colourData, s)}>{s}</option>)}
              </select>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <Qty value={l.qty} onChange={(n) => setQty(l.key, n)} label={l.product.name} />
              <button className="link-line min-h-8 text-sm" onClick={() => remove(l.key)} aria-label={`Remove ${l.product.name}, ${l.colourData.name}, ${l.size}`}>Remove</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
