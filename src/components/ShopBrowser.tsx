"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { applyFilters, peso, readFilters } from "@/lib/shop";
import { SIZES, type Product } from "@/lib/types";
import { Empty } from "./bits";
import { Icon } from "./icons";
import { Panel } from "./Panel";
import { ProductGrid } from "./ProductCard";

const names: Record<string, string> = { "adventure-awaits": "Adventure Awaits", gemini: "Gemini", "pisces-capricorn": "Pisces × Capricorn", originals: "Originals", "graphic-tee": "Graphic tees", essential: "Essentials" };
export function ShopBrowser({ products, hideCollection }: { products: Product[]; hideCollection?: boolean }) {
  const url = useSearchParams().toString();
  // Local state answers clicks at once; the address bar follows so filters can be shared and survive Back.
  const [qs, setQs] = useState(url);
  useEffect(() => setQs(url), [url]);
  const go = (q: string) => { setQs(q); history.replaceState(null, "", q ? `?${q}` : location.pathname); };
  const params = new URLSearchParams(qs);
  const [sheet, setSheet] = useState(false);
  const f = readFilters(params);
  const shown = applyFilters(products, f);
  const active = f.collection.length + f.size.length + f.colour.length + f.category.length + (f.max ? 1 : 0) + (f.stock ? 1 : 0);
  const write = (k: string, v: string | null) => { const q = new URLSearchParams(params); if (v) q.set(k, v); else q.delete(k); go(q.toString()); };
  const toggle = (k: "collection" | "size" | "colour" | "category", v: string) => write(k, (f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]).join(","));
  const clear = () => go(f.sort === "newest" ? "" : `sort=${f.sort}`);
  const colours = [...new Map(products.flatMap((p) => p.colours).map((c) => [c.id, c])).values()];
  const uniq = (k: "collection" | "category") => [...new Set(products.map((p) => p[k]))];
  const prices = [...new Set(products.map((p) => p.price))].sort((a, b) => a - b);
  const lo = prices[0] ?? 0, hi = prices.at(-1) ?? 0;

  const check = (k: "collection" | "category", v: string) => (
    <label key={v} className="flex min-h-10 items-center gap-3 text-ivory/85"><input type="checkbox" className="size-4 accent-ivory" checked={f[k].includes(v)} onChange={() => toggle(k, v)} />{names[v] ?? v}</label>
  );
  const form = (
    <div className="space-y-8">
      {!hideCollection && uniq("collection").length > 1 && <fieldset><legend className="mb-1 font-semibold">Collection</legend>{uniq("collection").map((v) => check("collection", v))}</fieldset>}
      {uniq("category").length > 1 && <fieldset><legend className="mb-1 font-semibold">Category</legend>{uniq("category").map((v) => check("category", v))}</fieldset>}
      <fieldset><legend className="mb-3 font-semibold">Size</legend><div className="grid grid-cols-3 gap-2">{SIZES.map((s) => <button key={s} type="button" aria-pressed={f.size.includes(s)} onClick={() => toggle("size", s)} className={`h-11 border text-sm font-semibold transition-colors ${f.size.includes(s) ? "border-ivory bg-ivory text-obsidian" : "border-ivory/30 hover:border-ivory"}`}>{s}</button>)}</div></fieldset>
      <fieldset><legend className="mb-1 font-semibold">Colour</legend>{colours.map((c) => <label key={c.id} className="flex min-h-10 items-center gap-3 text-ivory/85"><input type="checkbox" className="size-4 accent-ivory" checked={f.colour.includes(c.id)} onChange={() => toggle("colour", c.id)} /><span className="size-4 rounded-full border border-ivory/40" style={{ background: c.hex }} />{c.name}</label>)}</fieldset>
      {hi > lo && <fieldset><legend className="font-semibold">Price</legend><label className="mt-2 block text-ivory/85">Up to {peso(f.max ?? hi)}<input type="range" className="mt-3 block h-6 w-full accent-ivory" min={lo} max={hi} step={50} value={f.max ?? hi} onChange={(e) => write("max", +e.target.value >= hi ? null : e.target.value)} aria-valuetext={peso(f.max ?? hi)} /></label></fieldset>}
      <label className="flex min-h-10 items-center gap-3 font-semibold"><input type="checkbox" className="size-4 accent-ivory" checked={f.stock} onChange={() => write("stock", f.stock ? null : "1")} />In stock only</label>
    </div>
  );
  return (
    <div className="wrap pb-28">
      <div className="mb-6 flex min-h-12 items-center justify-between gap-4 border-y border-ivory/20 py-2">
        <button className="flex min-h-11 items-center gap-2 font-semibold lg:hidden" onClick={() => setSheet(true)}><Icon name="filter" size={18} />Filter{active ? ` (${active})` : ""}</button>
        <p className="hidden text-ivory/75 sm:block" role="status">{shown.length} {shown.length === 1 ? "product" : "products"}</p>
        <div className="flex items-center gap-5">
          {active > 0 && <button className="link-line hidden lg:inline-block" onClick={clear}>Clear filters</button>}
          {hi > lo && <label className="flex items-center gap-2"><span className="text-ivory/65">Sort</span><select className="min-h-11 bg-transparent font-semibold [&_option]:bg-midnight" value={f.sort} onChange={(e) => write("sort", e.target.value === "newest" ? null : e.target.value)}><option value="newest">Newest</option><option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option></select></label>}
        </div>
      </div>
      <div className="grid gap-10 lg:grid-cols-[13rem_1fr] xl:gap-14">
        <aside aria-label="Filters" className="hidden lg:block">{form}</aside>
        {shown.length ? <div className="lg:[&_ul.grid]:grid-cols-3"><ProductGrid products={shown} priority={4} /></div> : <Empty title="Nothing in that combination" action={<button className="btn btn-solid" onClick={clear}>Clear filters</button>}>No tee matches every filter you picked. Remove one, or start over.</Empty>}
      </div>
      <Panel open={sheet} onClose={() => setSheet(false)} side="sheet" label="Filters">
        <div className="px-5 pt-3">
          <div className="flex items-center justify-between py-2"><h2 className="display text-xl">Filter</h2><button className="icon-btn -mr-3" onClick={() => setSheet(false)} aria-label="Close filters"><Icon name="close" /></button></div>
          {form}
          <div className="sticky bottom-0 mt-6 flex gap-3 bg-obsidian py-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><button className="btn btn-line flex-1" onClick={clear}>Clear</button><button className="btn btn-solid flex-[2]" onClick={() => setSheet(false)}>Show {shown.length}</button></div>
        </div>
      </Panel>
    </div>
  );
}
