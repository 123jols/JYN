import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./icons";
import { Newsletter } from "./Newsletter";
import { ToTop } from "./ToTop";

const groups: [string, [string, string][]][] = [
  ["Shop", [["New arrivals", "/new-arrivals"], ["All products", "/shop"], ["Collections", "/collections"], ["Lookbook", "/lookbook"]]],
  ["Help", [["Contact", "/contact"], ["Order tracking", "/order-tracking"], ["Shipping", "/shipping"], ["Returns and exchanges", "/returns"], ["Size guide", "/size-guide"], ["Questions", "/faq"]]],
  ["JYN", [["Our story", "/about"], ["Privacy", "/privacy"], ["Terms", "/terms"]]],
];
export function Footer() {
  return (
    <footer className="relative isolate overflow-clip bg-obsidian pt-20 md:pt-28">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/scene/ridge.webp`} alt="" loading="lazy" className="absolute bottom-0 left-0 -z-10 w-full min-w-[56rem] opacity-25" />
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
          <Newsletter />
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {groups.map(([t, links]) => (
              <div key={t}><h2 className="font-semibold">{t}</h2><ul className="mt-2">{links.map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-ivory/70 transition-colors hover:text-ivory">{l}</Link></li>)}</ul></div>
            ))}
            <div><h2 className="font-semibold">Follow</h2><ul className="mt-2">{Object.entries(site.social).filter(([, u]) => u).map(([l, u]) => <li key={l}><a href={u} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-ivory/70 transition-colors hover:text-ivory">{l}</a></li>)}</ul></div>
          </nav>
        </div>
        <Logo className="mt-20 w-full md:mt-28" />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-sm text-ivory/75">
          <p>© {new Date().getFullYear()} JYN. Philippines. Prices in PHP (₱).</p><ToTop />
        </div>
      </div>
    </footer>
  );
}
