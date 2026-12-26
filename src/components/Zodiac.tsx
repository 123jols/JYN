"use client";
import Link from "next/link";
import { useState } from "react";
import { signs } from "@/content/zodiac";

export function Zodiac() {
  const [i, set] = useState(2);
  const s = signs[i];
  return (
    <section className="wrap py-24 md:py-36" aria-labelledby="zodiac">
      <h2 id="zodiac" className="display text-[clamp(2rem,7vw,6rem)]" data-reveal>Twelve signs.<br />Three drawn.</h2>
      <div className="mt-12 grid items-center gap-10 md:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="mx-auto w-full max-w-[36rem]">
          <svg key={s.id} viewBox="-4 -4 108 108" className="w-full overflow-visible" fill="none" role="img" aria-label={`${s.name} constellation`}>
            {s.lines.map(([a, b], k) => <line key={k} pathLength={1} strokeDasharray={1} x1={s.stars[a][0]} y1={s.stars[a][1]} x2={s.stars[b][0]} y2={s.stars[b][1]} stroke="#b89a63" strokeWidth=".32"><animate attributeName="stroke-dashoffset" from="1" to="0" dur="0.7s" begin={`${k * 0.05}s`} fill="freeze" /></line>)}
            {s.stars.map(([x, y, r], k) => <g key={k}><circle cx={x} cy={y} r={r * 0.95} fill="#ede8db" opacity=".09" /><circle cx={x} cy={y} r={r * 0.42} fill="#ede8db" /></g>)}
          </svg>
        </div>
        <div>
          <div className="min-h-52 md:min-h-60" aria-live="polite">
            <h3 className="display text-[clamp(2rem,4.6vw,4rem)]">{s.name}</h3>
            <p className="mt-2 text-ivory/70">{s.dates}</p>
            {s.collection ? <Link href={`/collections/${s.collection}`} className="btn btn-solid mt-7">Shop {s.name}</Link> : <p className="mt-7 max-w-[34ch] text-ivory/80">Not drawn yet. When this sign gets its tee, it lights up here.</p>}
          </div>
          <div className="grid grid-cols-4 gap-px bg-ivory/15 p-px sm:grid-cols-6" role="group" aria-label="Choose a sign">
            {signs.map((x, k) => (
              <button key={x.id} aria-pressed={k === i} aria-label={`${x.name}${x.collection ? ", available" : ""}`} onClick={() => set(k)} onPointerEnter={(e) => e.pointerType === "mouse" && set(k)} className={`grid aspect-square place-items-center transition-colors duration-200 ${k === i ? "bg-ivory text-obsidian" : `bg-obsidian ${x.collection ? "text-gold" : "text-ivory/45"}`}`}>
                <svg viewBox="0 0 24 24" className="w-7 md:w-8" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden><path d={x.glyph} /></svg>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-ivory/65">Signs in gold are available now.</p>
        </div>
      </div>
    </section>
  );
}
