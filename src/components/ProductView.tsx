"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { inStock, peso } from "@/lib/shop";
import { useMounted, useShop, useUI } from "@/lib/store";
import { SIZES, type Product, type Size } from "@/lib/types";
import { Acc, OwnerNote } from "./bits";
import { Icon } from "./icons";
import { Panel } from "./Panel";
import { ProductCard, WishButton } from "./ProductCard";
import { useCommerce } from "./Providers";
import { Qty } from "./Qty";
import { Shot } from "./Shot";
import { SizeGuide } from "./SizeGuide";

/** Follows ?colour= in the address, so links can open a product in a given colour. */
function UrlColour({ pick }: { pick: (id: string) => void }) { const q = useSearchParams().get("colour"); useEffect(() => { if (q) pick(q); }, [q]); return null; } // eslint-disable-line react-hooks/exhaustive-deps

export function ProductView({ product, collectionName }: { product: Product; collectionName: string }) {
  const { products, mode } = useCommerce();
  const router = useRouter();
  const mounted = useMounted();
  const { add, view, recent } = useShop();
  const { open, say } = useUI();
  const [cid, setCid] = useState(product.colours[0].id);
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [missing, setMissing] = useState(false);
  const [guide, setGuide] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const [near, setNear] = useState(false);
  const [shotAt, setShotAt] = useState(0);
  const [bar, setBar] = useState(false);
  const main = useRef<HTMLDivElement>(null), sizes = useRef<HTMLFieldSetElement>(null), rail = useRef<HTMLUListElement>(null);
  const c = product.colours.find((x) => x.id === cid)!;
  const gone = c.soldOut.length === SIZES.length;

  useEffect(() => view(product.handle), [product.handle, view]);
  useEffect(() => { // The bar stands in for the main button, and steps aside for the footer.
    const seen = new Map<Element, boolean>(); const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting)); setBar(![...seen.values()].some(Boolean)); }); io.observe(main.current!); const foot = document.querySelector("footer"); if (foot) io.observe(foot); return () => io.disconnect(); }, []);

  const colour = (id: string) => {
    setCid(id); setShotAt(0); rail.current?.scrollTo({ left: 0 });
    const next = product.colours.find((x) => x.id === id)!;
    if (size && !inStock(next, size)) setSize(null);
    history.replaceState(null, "", `?colour=${id}`);
  };
  const buy = (now = false) => {
    if (!size) { setMissing(true); sizes.current?.scrollIntoView({ block: "center", behavior: "smooth" }); sizes.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus({ preventScroll: true }); return; }
    add(product.handle, c.id, size, qty);
    if (now) router.push("/checkout"); else { say("Added to bag"); open("bag"); }
  };
  const related = [...products].filter((p) => p.handle !== product.handle).sort((a, b) => Number(b.collection === product.collection) - Number(a.collection === product.collection) || b.order - a.order).slice(0, 4);
  const seen = mounted ? recent.filter((h) => h !== product.handle).flatMap((h) => products.find((p) => p.handle === h) ?? []).slice(0, 4) : [];
  const z = zoom === null ? null : c.shots[zoom];
  const step = (n: number) => { setNear(false); setZoom((v) => (v! + n + c.shots.length) % c.shots.length); };

  return (
    <>
      <Suspense><UrlColour pick={(id) => { if (product.colours.some((x) => x.id === id)) setCid(id); }} /></Suspense>
      <div className="grid gap-x-10 pt-16 md:pt-20 lg:grid-cols-[1.45fr_1fr] lg:pr-[clamp(1rem,3.4vw,3.25rem)] xl:gap-x-16">
        <div className="relative min-w-0">
          <ul ref={rail} key={c.id} className="snap page-in flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-1 lg:overflow-visible" onScroll={(e) => setShotAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {c.shots.map((s, i) => (
              <li key={i} className={`relative aspect-[4/5] w-full shrink-0 snap-center lg:w-auto ${i === 0 ? "lg:col-span-2 lg:aspect-[1/1]" : ""} ${s.kind === "photo" ? "lg:col-span-2 lg:aspect-[16/10]" : ""}`}>
                <button className="absolute inset-0 cursor-zoom-in" onClick={() => { setNear(false); setZoom(i); }} aria-label={`Enlarge: ${s.alt}`}><Shot shot={s} priority={i === 0} sizes={i === 0 || s.kind === "photo" ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"} /></button>
              </li>
            ))}
          </ul>
          <p className="absolute right-4 bottom-4 bg-obsidian px-2.5 py-1 text-sm tabular-nums lg:hidden" aria-hidden>{shotAt + 1} / {c.shots.length}</p>
        </div>

        <div className="px-4 pt-7 sm:px-6 lg:px-0 lg:pt-12"><div className="lg:sticky lg:top-24 lg:pb-12">
          <Link href={`/collections/${product.collection}`} className="link-line text-ivory/80">{collectionName}</Link>
          <div className="mt-3 flex items-start justify-between gap-4"><h1 className="display text-[clamp(1.6rem,3vw,2.75rem)]">{product.name}</h1><WishButton product={product} className="icon-btn -mt-1 -mr-3" /></div>
          <p className="mt-3 text-xl tabular-nums">{peso(product.price)}</p>
          <p className="mt-5 max-w-[52ch] text-ivory/80">{product.description}</p>

          <fieldset className="mt-7"><legend className="mb-2"><span className="font-semibold">Colour</span> <span className="text-ivory/75">{c.name}</span></legend>
            <div className="-ml-1 flex gap-1">{product.colours.map((x) => <button key={x.id} aria-pressed={x.id === cid} aria-label={x.name} onClick={() => colour(x.id)} className="grid size-11 place-items-center"><span className={`size-7 rounded-full border border-ivory/40 ${x.id === cid ? "outline outline-ivory outline-offset-4" : ""}`} style={{ background: x.hex }} /></button>)}</div></fieldset>

          <fieldset ref={sizes} className="mt-5" aria-describedby="size-msg">
            <legend className="float-left font-semibold">Size</legend><button type="button" className="link-line float-right" onClick={() => setGuide(true)}>Size guide</button>
            <div className="clear-both grid grid-cols-6 gap-1.5 pt-3">{SIZES.map((s) => { const ok = inStock(c, s); return <button key={s} disabled={!ok} aria-pressed={size === s} aria-label={ok ? s : `${s}, sold out`} onClick={() => { setSize(s); setMissing(false); }} className={`h-[3.25rem] border font-semibold transition-colors ${size === s ? "border-ivory bg-ivory text-obsidian" : missing ? "border-[#e2777c]" : "border-ivory/35 enabled:hover:border-ivory"} disabled:border-ivory/15 disabled:text-ivory/35 disabled:line-through`}>{s}</button>; })}</div>
            <p id="size-msg" role="alert" className="mt-2 min-h-6 text-sm text-[#ef9a9e]">{missing && "Choose a size first."}</p>
          </fieldset>

          <div ref={main} className="mt-1 flex gap-2"><Qty value={qty} onChange={setQty} label={product.name} /><button className="btn btn-solid flex-1" disabled={gone} onClick={() => buy()}>{gone ? "Sold out" : "Add to bag"}</button></div>
          <button className="btn btn-line mt-2 w-full" disabled={gone} onClick={() => buy(true)}>Buy now</button>
          <p className="mt-3 text-sm text-ivory/70">{gone ? "Every size in this colour is sold out." : size ? `${c.name}, size ${size} is available.` : c.soldOut.length ? `Sold out in ${c.soldOut.join(", ")}.` : "All sizes available."}{mode === "demo" && " Sample stock data."}</p>

          <div className="mt-8 border-t border-ivory/20">
            <Acc title="Product details" open><ul>{product.details.map((x) => <li key={x}>{x}</li>)}</ul></Acc>
            <Acc title="Fabric and care"><p>Wash cold, inside out, with similar colours. Hang to dry. Keep the iron off the print.</p><OwnerNote>add the fabric composition and weight.</OwnerNote></Acc>
            <Acc title="Shipping and returns"><p>We ship across the Philippines. Rates and times are on the <Link className="link-line" href="/shipping">shipping page</Link>, and exchanges are covered under <Link className="link-line" href="/returns">returns</Link>.</p></Acc>
          </div>
        </div></div>
      </div>

      {([["You may also like", related], ["Recently viewed", seen]] as const).map(([t, list]) => list.length > 0 && (
        <section key={t} className="wrap pt-20 last-of-type:pb-28 md:pt-28"><h2 className="display mb-7 text-[clamp(1.35rem,2.6vw,2.25rem)]">{t}</h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-9 md:gap-x-5 lg:grid-cols-4">{list.map((p) => <li key={p.handle} className="min-w-0"><ProductCard product={p} /></li>)}</ul></section>
      ))}

      <div className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 bg-obsidian px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden ${bar ? "" : "invisible translate-y-full"}`}>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{product.name}</p><p className="text-sm text-ivory/75">{peso(product.price)}{size && `, ${size}`}</p></div>
        <button className="btn btn-solid" disabled={gone} onClick={() => buy()}>{gone ? "Sold out" : size ? "Add to bag" : "Choose size"}</button>
      </div>

      <Panel open={guide} onClose={() => setGuide(false)} side="centre" label="Size guide"><div className="p-5 md:p-8"><div className="mb-5 flex items-center justify-between"><h2 className="display text-2xl">Size guide</h2><button className="icon-btn -mr-3" onClick={() => setGuide(false)} aria-label="Close size guide"><Icon name="close" /></button></div><SizeGuide /></div></Panel>
      <Panel open={z !== null} onClose={() => setZoom(null)} side="full" label="Product images" className="!bg-studio text-obsidian">
        {z && <div className="relative h-full" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
          <div className="h-full overflow-auto overscroll-contain" style={{ touchAction: "pan-x pan-y pinch-zoom" }}>
            <button aria-label={near ? "Zoom out" : "Zoom in"} className={`relative block ${near ? "h-[220%] w-[220%] cursor-zoom-out" : "h-full w-full cursor-zoom-in"}`} onClick={(e) => { const box = e.currentTarget.parentElement!; const r = e.currentTarget.getBoundingClientRect(); const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; setNear(!near); if (!near && e.detail) requestAnimationFrame(() => box.scrollTo(fx * box.scrollWidth - innerWidth / 2, fy * box.scrollHeight - innerHeight / 2)); }}>
              {z.zoom ? <Shot shot={z} sizes="1480px" /> : <Image src={z.src} alt={z.alt} fill quality={88} sizes="1480px" className="object-contain" />}
            </button>
          </div>
          <button className="absolute top-3 right-3 grid size-12 place-items-center bg-obsidian text-ivory" onClick={() => setZoom(null)} aria-label="Close images"><Icon name="close" /></button>
          <div className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center bg-obsidian text-ivory"><button className="grid size-12 place-items-center" onClick={() => step(-1)} aria-label="Previous image"><Icon name="back" /></button><span className="px-2 tabular-nums">{zoom! + 1} / {c.shots.length}</span><button className="grid size-12 place-items-center" onClick={() => step(1)} aria-label="Next image"><Icon name="arrow" /></button></div>
        </div>}
      </Panel>
    </>
  );
}
