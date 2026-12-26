import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/bits";
import { collections } from "@/content/catalog";
export const metadata: Metadata = { title: "Collections", description: "Adventure Awaits, Gemini, Pisces × Capricorn and Originals." };
const art: Record<string, string> = { "adventure-awaits": "look-camp", gemini: "look-twins", "pisces-capricorn": "look-hang-black", originals: "photo-logo-fronts" };
export default function Collections() {
  return <><PageHead title="Collections" /><ul className="wrap grid gap-x-5 gap-y-14 pb-28 md:grid-cols-2">{collections.map((c, i) => (
    <li key={c.handle} className={i % 2 ? "md:mt-24" : ""}><Link href={`/collections/${c.handle}`} className="group block">
      <span className="relative block aspect-[4/5] overflow-clip"><Image src={`/lookbook/${art[c.handle]}.webp`} alt="" fill sizes="(min-width: 768px) 48vw, 100vw" priority={i < 2} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]" /></span>
      <h2 className="display mt-5 text-[clamp(1.5rem,3.2vw,2.75rem)]">{c.name}</h2><p className="mt-2 font-type text-ivory/80">{c.tagline}</p></Link></li>))}</ul></>;
}
