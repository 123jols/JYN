"use client";
import Link from "next/link";
import { fill, peso, subtotal } from "@/lib/shop";
import { useMounted, useShop } from "@/lib/store";
import { BagLines } from "./BagLines";
import { Icon } from "./icons";
import { Panel } from "./Panel";
import { useCommerce } from "./Providers";

export function BagDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { products } = useCommerce();
  const mounted = useMounted();
  const stored = useShop((s) => s.lines);
  const lines = mounted ? fill(stored, products) : [];
  return (
    <Panel open={open} onClose={onClose} side="right" label="Shopping bag">
      <div className="flex h-full flex-col px-5 pt-[env(safe-area-inset-top)] sm:px-7">
        <div className="flex h-20 shrink-0 items-center justify-between"><h2 className="display text-xl">Your bag</h2><button className="icon-btn -mr-3" onClick={onClose} aria-label="Close bag"><Icon name="close" /></button></div>
        {lines.length ? (
          <>
            <div className="-mr-3 flex-1 overflow-y-auto overscroll-contain pr-3"><BagLines lines={lines} onNavigate={onClose} /></div>
            <div className="shrink-0 border-t border-ivory/25 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <p className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="tabular-nums">{peso(subtotal(lines))}</span></p>
              <p className="mt-1 text-sm text-ivory/65">Shipping and discount codes at checkout.</p>
              <Link href="/checkout" onClick={onClose} className="btn btn-solid mt-4 w-full">Checkout</Link>
              <div className="mt-3 flex justify-between text-sm"><button className="link-line min-h-8" onClick={onClose}>Continue shopping</button><Link href="/bag" onClick={onClose} className="link-line grid min-h-8 place-items-center">View full bag</Link></div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-start justify-center pb-24">
            <p className="display text-3xl">Nothing packed yet</p>
            <p className="mt-3 text-ivory/70">Pick a side, Earth or Stars, and start there.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href="/collections/adventure-awaits" onClick={onClose} className="btn btn-solid">Earth</Link><Link href="/collections/gemini" onClick={onClose} className="btn btn-line">Stars</Link></div>
          </div>
        )}
      </div>
    </Panel>
  );
}
