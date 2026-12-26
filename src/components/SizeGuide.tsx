"use client";
import { useState } from "react";
import { chart } from "@/content/sizes";
import { SIZES } from "@/lib/types";
import { OwnerNote } from "./bits";

const cols = [["chest", "Chest"], ["length", "Length"], ["shoulder", "Shoulder"], ["sleeve", "Sleeve"]] as const;
export function SizeGuide() {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [mine, setMine] = useState("");
  const show = (n: number) => (unit === "cm" ? n : (n / 2.54).toFixed(1));
  const cm = parseFloat(mine) * (unit === "cm" ? 1 : 2.54);
  // Closest flat chest width to a tee the shopper already owns.
  const best = cm > 30 && cm < 90 ? SIZES.reduce((a, b) => (Math.abs(chart[b].chest - cm) < Math.abs(chart[a].chest - cm) ? b : a)) : null;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <label className="block max-w-xs"><span className="font-semibold">Find your size</span><span className="mt-1 block text-sm text-ivory/70">Lay a tee you like flat and measure armpit to armpit.</span>
          <span className="mt-3 flex items-center gap-2"><input className="field w-28" inputMode="decimal" value={mine} onChange={(e) => setMine(e.target.value)} placeholder={unit === "cm" ? "58" : "22.8"} />{unit}</span></label>
        <div className="flex border border-ivory/35" role="group" aria-label="Units">{(["cm", "in"] as const).map((u) => <button key={u} aria-pressed={unit === u} onClick={() => { setUnit(u); setMine(""); }} className={`h-11 w-14 font-semibold ${unit === u ? "bg-ivory text-obsidian" : ""}`}>{u}</button>)}</div>
      </div>
      <p role="status" className="mt-3 min-h-6">{best && <>Closest match: <strong>{best}</strong>, with a chest of {show(chart[best].chest)} {unit}.</>}</p>
      <div className="mt-4 overflow-x-auto"><table className="w-full border-collapse text-left tabular-nums">
        <caption className="sr-only">Garment measurements in {unit}</caption>
        <thead><tr className="border-b border-ivory/40 text-sm"><th scope="col" className="py-3 pr-3">Size</th>{cols.map(([k, l]) => <th scope="col" key={k} className="py-3 pr-3 font-semibold">{l}</th>)}</tr></thead>
        <tbody>{SIZES.map((s) => <tr key={s} className={`border-b border-ivory/15 ${s === best ? "bg-ivory text-obsidian" : ""}`}><th scope="row" className="py-3 pr-3 pl-1">{s}</th>{cols.map(([k]) => <td key={k} className="py-3 pr-3">{show(chart[s][k])}</td>)}</tr>)}</tbody>
      </table></div>
      <OwnerNote>these are sample measurements. Replace them in src/content/sizes.ts with the real garment specs.</OwnerNote>
    </div>
  );
}
