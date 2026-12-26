"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { useMounted, useShop, useUI } from "@/lib/store";
import { Icon, Logo } from "./icons";
import { Panel } from "./Panel";
import { BagDrawer } from "./BagDrawer";
import { SearchPanel } from "./SearchPanel";

export function Header() {
  const path = usePathname();
  const { panel, open, note, say } = useUI();
  const mounted = useMounted();
  const count = useShop((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const wishes = useShop((s) => s.wishlist.length);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const last = useRef(0);
  const home = path === "/";

  useEffect(() => {
    const on = () => {
      const y = scrollY;
      setSolid(y > (home ? innerHeight * 0.75 : 24));
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > last.current && y > 220);
        if (y > last.current) setDrop(null);
        last.current = y;
      }
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [home]);
  useEffect(() => { setDrop(null); setHidden(false); }, [path]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => say(""), 2600); return () => clearTimeout(t); }, [note, say]);

  const badge = (n: number) => mounted && n > 0 && <span key={n} className="tick absolute top-1 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ivory px-1 text-[0.6875rem] leading-none font-bold text-obsidian tabular-nums">{n}</span>;

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[transform,background-color] duration-300 ${hidden ? "-translate-y-full" : ""} ${solid || drop ? "bg-obsidian" : ""}`}
      >
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
          <div className="flex items-center gap-1">
            <button className="icon-btn -ml-3 lg:hidden" onClick={() => open("menu")} aria-label="Open menu"><Icon name="menu" size={22} /></button>
            <Link href="/" aria-label="JYN home" className="hidden py-2 lg:block"><Logo className="h-7 w-auto" /></Link>
          </div>
          <Link href="/" aria-label="JYN home" className="py-2 lg:hidden"><Logo className="h-6 w-auto" /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[0.9375rem] font-medium">
              {nav.map((n) => {
                const current = path === n.href ? "page" as const : undefined;
                return (
                  <li key={n.href} className="relative" onMouseEnter={() => setDrop(n.children ? n.label : null)} onMouseLeave={() => setDrop(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(null)} onKeyDown={(e) => e.key === "Escape" && setDrop(null)}>
                    <span className="flex items-center gap-0.5">
                      <Link href={n.href} className="nav-line" aria-current={current}>{n.label}</Link>
                      {n.children && <button className="-mr-3 p-1" aria-label={`${n.label} menu`} aria-expanded={drop === n.label} onClick={() => setDrop(drop === n.label ? null : n.label)}><Icon name="chevron" size={14} className={`transition-transform duration-200 ${drop === n.label ? "rotate-180" : ""}`} /></button>}
                    </span>
                    {n.children && (
                      <div className={`absolute top-full left-0 -ml-5 pt-4 transition duration-200 ${drop === n.label ? "" : "invisible -translate-y-1 opacity-0"}`}>
                        <ul className="min-w-56 bg-obsidian p-5">
                          {n.children.map((c) => <li key={c.href}><Link href={c.href} onClick={() => setDrop(null)} className="block py-2 text-ivory/75 transition-colors hover:text-ivory">{c.label}</Link></li>)}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="-mr-3 flex items-center justify-end">
            <button className="icon-btn" onClick={() => open("search")} aria-label="Search"><Icon name="search" /></button>
            <Link className="icon-btn hidden sm:inline-grid" href="/account" aria-label="Account"><Icon name="user" /></Link>
            <Link className="icon-btn relative hidden sm:inline-grid" href="/wishlist" aria-label="Wishlist"><Icon name="heart" />{badge(wishes)}</Link>
            <button className="icon-btn relative" onClick={() => open("bag")} aria-label={mounted ? `Shopping bag, ${count} items` : "Shopping bag"}><Icon name="bag" />{badge(count)}</button>
          </div>
        </div>
      </header>

      <Panel open={panel === "menu"} onClose={() => open(null)} side="full" label="Menu">
        <div className="flex min-h-full flex-col px-4 pt-[env(safe-area-inset-top)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex h-16 items-center justify-between"><Logo className="h-6 w-auto" /><button className="icon-btn -mr-3" onClick={() => open(null)} aria-label="Close menu"><Icon name="close" size={22} /></button></div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <li key={n.href} className="enter" style={{ "--d": `${i * 0.05}s`, "--intro": "0s" } as React.CSSProperties}>
                  <Link href={n.href} onClick={() => open(null)} className="display block py-2 text-[clamp(1.75rem,9.4vw,3rem)]">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid grid-cols-2 gap-x-6 border-t border-ivory/20 pt-5">
            {[["Wishlist", "/wishlist"], ["Account", "/account"], ["Track an order", "/order-tracking"], ["Size guide", "/size-guide"], ["Shipping", "/shipping"], ["Contact", "/contact"]].map(([l, h]) => <li key={h}><Link href={h} onClick={() => open(null)} className="block py-2.5 text-ivory/80">{l}</Link></li>)}
          </ul>
        </div>
      </Panel>
      <SearchPanel open={panel === "search"} onClose={() => open(null)} />
      <BagDrawer open={panel === "bag"} onClose={() => open(null)} />
      <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 flex justify-center transition duration-300 ${note ? "" : "translate-y-3 opacity-0"}`}>
        <p className="bg-ivory px-5 py-3 text-sm font-semibold text-obsidian">{note || "\u00a0"}</p>
      </div>
    </>
  );
}
