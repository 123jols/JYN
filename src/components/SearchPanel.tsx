"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { peso, searchProducts } from "@/lib/shop";
import { useShop } from "@/lib/store";
import { Icon } from "./icons";
import { Panel } from "./Panel";
import { useCommerce } from "./Providers";
import { Shot } from "./Shot";

export function SearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { products } = useCommerce();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [term, setTerm] = useState("");
  const q = useDeferredValue(term.trim());
  const { searches, search, clearSearches } = useShop();
  const found = searchProducts(products, q);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  const go = (t: string) => { search(t); router.push(`/search?q=${encodeURIComponent(t)}`); onClose(); };
  return (
    <Panel open={open} onClose={onClose} side="top" label="Search">
      <div className="wrap pt-[calc(env(safe-area-inset-top)+1rem)] pb-10">
        <form role="search" className="flex items-center gap-3 border-b border-ivory" onSubmit={(e) => { e.preventDefault(); if (term.trim()) go(term.trim()); }}>
          <Icon name="search" size={24} />
          <input ref={input} type="search" value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Search products" placeholder="Search tees" className="h-16 min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-ivory/45 md:h-20 md:text-3xl [&::-webkit-search-cancel-button]:hidden" />
          <button type="button" className="icon-btn -mr-3" onClick={onClose} aria-label="Close search"><Icon name="close" /></button>
        </form>
        {q.length < 2 ? (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            {searches.length > 0 && <span className="text-ivory/60">Recent</span>}
            {(searches.length ? searches : ["Gemini", "Adventure", "Black", "Forest"]).map((s) => <button key={s} className="link-line my-2" onClick={() => setTerm(s)}>{s}</button>)}
            {searches.length > 0 && <button className="ml-auto min-h-10 text-sm text-ivory/60 hover:text-ivory" onClick={clearSearches}>Clear history</button>}
          </div>
        ) : found.length ? (
          <>
            <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Suggestions">
              {found.slice(0, 4).map((p) => (
                <li key={p.handle}><Link href={`/products/${p.handle}`} onClick={() => { search(q); onClose(); }} className="grid grid-cols-[5rem_1fr] items-center gap-4 lg:grid-cols-1">
                  <span className="relative block aspect-[4/5]"><Shot shot={p.colours[0].shots[0]} sizes="(min-width: 1024px) 22vw, 80px" /></span>
                  <span><span className="block font-semibold">{p.name}</span><span className="text-ivory/70">{peso(p.price)}</span></span>
                </Link></li>
              ))}
            </ul>
            <button className="link-line mt-6" onClick={() => go(q)}>See {found.length === 1 ? "the result" : `all ${found.length} results`}</button>
          </>
        ) : <p className="mt-6 text-ivory/75" role="status">Nothing matches “{q}”. Try a sign, a colour or “adventure”.</p>}
      </div>
    </Panel>
  );
}
