"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { looks, type Look } from "@/content/looks";
import { peso } from "@/lib/shop";
import { Icon } from "./icons";
import { Panel } from "./Panel";
import { useCommerce } from "./Providers";
import { Shot } from "./Shot";

const place = ["md:col-span-12", "md:col-span-5 md:col-start-2", "md:col-span-5 md:col-start-8 md:mt-48", "md:col-span-6 md:col-start-1", "md:col-span-4 md:col-start-8 md:mt-40", "md:col-span-5 md:col-start-2 md:-mt-10", "md:col-span-5 md:col-start-8 md:mt-24", "md:col-span-10 md:col-start-2"];
const filters = [["all", "Everything"], ["earth", "Earth"], ["stars", "Stars"]] as const;

export function Lookbook() {
  const { products } = useCommerce();
  const [world, setWorld] = useState<(typeof filters)[number][0]>("all");
  const [at, setAt] = useState<number | null>(null);
  const [spot, setSpot] = useState<string | null>(null);
  const x0 = useRef(0), root = useRef<HTMLUListElement>(null);
  const list = looks.filter((l) => world === "all" || l.world === world);
  const look = at === null ? null : list[at];
  const step = (n: number) => setAt((v) => (v! + n + list.length) % list.length);
  const item = (h: string) => products.find((p) => p.handle === h);

  useEffect(() => {
    let kill = () => {}, dead = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return; gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia(root.current!);
      mm.add("(prefers-reduced-motion: no-preference)", () => { gsap.utils.toArray<HTMLElement>("[data-par]").forEach((n) => gsap.fromTo(n, { yPercent: -3.5 }, { yPercent: 3.5, ease: "none", scrollTrigger: { trigger: n.parentElement, start: "top bottom", end: "bottom top", scrub: true } })); });
      kill = () => mm.revert();
    })();
    return () => { dead = true; kill(); };
  }, [world]);

  const Spots = ({ l }: { l: Look }) => l.spots.map((s) => {
    const p = item(s.handle); const id = l.id + s.colour; if (!p) return null;
    return (
      <span key={id} className="absolute z-10" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
        <button aria-expanded={spot === id} aria-label={`Show ${p.name}`} onClick={() => setSpot(spot === id ? null : id)} className="grid size-12 -translate-1/2 place-items-center"><span className={`grid size-7 place-items-center rounded-full border-2 border-obsidian/50 bg-ivory text-obsidian shadow transition-transform duration-200 ${spot === id ? "rotate-45" : ""}`}><Icon name="plus" size={14} /></span></button>
        {spot === id && <Link href={`/products/${p.handle}?colour=${s.colour}`} className={`page-in absolute top-5 w-48 bg-obsidian p-4 text-sm ${s.x > 60 ? "right-0" : s.x < 40 ? "left-0" : "-left-24"}`}><span className="block font-semibold">{p.name}</span><span className="mt-1 flex items-center justify-between text-ivory/80">{peso(p.price)}<Icon name="arrow" size={16} /></span></Link>}
      </span>
    );
  });
  return (
    <div className="wrap pb-28">
      <div className="mb-8 flex gap-7" role="group" aria-label="Filter looks">{filters.map(([k, l]) => <button key={k} aria-pressed={world === k} onClick={() => { setWorld(k); setSpot(null); }} className={`min-h-11 text-lg font-semibold ${world === k ? "underline decoration-1 underline-offset-8" : "text-ivory/60 hover:text-ivory"}`}>{l}</button>)}</div>
      <ul ref={root} key={world} className="grid gap-x-5 gap-y-14 md:grid-cols-12 md:gap-y-28">
        {list.map((l, i) => (
          <li key={l.id} className={place[world === "all" ? i : [1, 2, 7, 3, 4, 0][i % 6]]}>
            <figure>
              <div className="relative" data-reveal="image">
                <button onClick={() => setAt(i)} aria-label={`View ${l.title} full screen`} className="block w-full cursor-zoom-in overflow-clip"><span data-par className="block scale-[1.08]"><Image src={l.src} alt={l.alt} width={l.w} height={l.h} priority={i === 0} sizes={place[i]?.includes("span-12") ? "100vw" : "(min-width: 768px) 50vw, 100vw"} className="h-auto w-full" /></span></button>
                <Spots l={l} />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4"><span className="display text-[clamp(1.1rem,1.9vw,1.6rem)]">{l.title}</span><button className="link-line shrink-0" onClick={() => setAt(i)}>Shop the look</button></figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Panel open={!!look} onClose={() => setAt(null)} side="full" label="Look viewer">
        {look && <div className="grid h-full grid-rows-[1fr_auto] lg:grid-cols-[1fr_22rem] lg:grid-rows-1" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
          <div className="relative min-h-0 overflow-clip" onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }} style={{ touchAction: "pan-y pinch-zoom" }}><Image key={look.id} src={look.src} alt={look.alt} fill sizes="100vw" draggable={false} className="page-in object-contain" /></div>
          <div className="flex flex-col gap-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:justify-end lg:p-8">
            <h2 className="display text-2xl">{look.title}</h2>
            <ul className="space-y-3">{look.spots.map((s) => { const p = item(s.handle), c = p?.colours.find((x) => x.id === s.colour); return p && c && <li key={s.colour}><Link href={`/products/${p.handle}?colour=${s.colour}`} className="grid grid-cols-[4.5rem_1fr] items-center gap-4"><span className="relative block aspect-[4/5]"><Shot shot={c.shots[0]} sizes="72px" /></span><span><span className="block font-semibold">{p.name}</span><span className="text-ivory/75">{c.name}, {peso(p.price)}</span></span></Link></li>; })}</ul>
            <div className="flex items-center gap-1"><button className="icon-btn -ml-3" onClick={() => step(-1)} aria-label="Previous look"><Icon name="back" /></button><span className="tabular-nums">{at! + 1} / {list.length}</span><button className="icon-btn" onClick={() => step(1)} aria-label="Next look"><Icon name="arrow" /></button></div>
          </div>
          <button className="absolute top-3 right-3 grid size-12 place-items-center bg-obsidian" onClick={() => setAt(null)} aria-label="Close viewer"><Icon name="close" /></button>
        </div>}
      </Panel>
    </div>
  );
}
