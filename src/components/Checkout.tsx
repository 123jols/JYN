"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { demoDiscounts, shippingRates } from "@/content/site";
import { zoneOf } from "@/content/ph";
import { useLocalAccount, type Order } from "@/lib/account";
import { addressSchema, fieldErrors } from "@/lib/address";
import { fill, peso, subtotal } from "@/lib/shop";
import { useMounted, useShop } from "@/lib/store";
import { AddressFields, Field } from "./AddressFields";
import { Empty, OwnerNote } from "./bits";
import { useCommerce } from "./Providers";
import { Shot } from "./Shot";

export function Checkout() {
  const { products, mode } = useCommerce(); const mounted = useMounted();
  const { lines: stored, clear } = useShop(); const account = useLocalAccount();
  const lines = fill(stored, products);
  const saved = account.addresses[0];
  const [province, setProvince] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [code, setCode] = useState(""); const [applied, setApplied] = useState<string | null>(null); const [codeMsg, setCodeMsg] = useState("");
  const [busy, setBusy] = useState(false); const [fail, setFail] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);
  if (!mounted) return <div className="min-h-[60vh]" />;
  if (placed) return (
    <div className="wrap max-w-3xl pb-28"><h2 className="display text-[clamp(1.6rem,4vw,3rem)]">Demo order {placed.id}</h2>
      <p className="mt-4 text-lg text-ivory/85">This was a test run. No payment was taken, nobody was notified, and nothing will ship.</p>
      <ul className="mt-8 divide-y divide-ivory/15 border-y border-ivory/20">{placed.items.map((i) => <li key={i.name + i.detail} className="flex justify-between gap-4 py-3"><span>{i.name}<span className="block text-sm text-ivory/70">{i.detail}, qty {i.qty}</span></span><span className="tabular-nums">{peso(i.price * i.qty)}</span></li>)}</ul>
      <p className="mt-4 flex justify-between text-lg font-semibold"><span>Total</span><span>{peso(placed.total)}</span></p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/account" className="btn btn-solid">View in account</Link><Link href="/shop" className="btn btn-line">Keep browsing</Link></div></div>
  );
  if (!lines.length) return <div className="wrap pb-28"><Empty title="Your bag is empty" action={<Link href="/shop" className="btn btn-solid">Shop all</Link>}>Add a tee before checking out.</Empty></div>;

  const zone = zoneOf(province || saved?.province || ""); const rate = shippingRates.find((r) => r.id === zone);
  const sub = subtotal(lines); const off = applied && mode === "demo" ? Math.round(sub * demoDiscounts[applied]) : 0; const total = sub - off + (rate?.price ?? 0);
  const applyCode = () => {
    const c = code.trim().toUpperCase();
    if (!c) return setCodeMsg("Enter a code first.");
    if (mode === "shopify") { setApplied(c); setCodeMsg(`${c} will be checked on the payment page.`); return; }
    if (demoDiscounts[c]) { setApplied(c); setCodeMsg(`${c} applied: ${demoDiscounts[c] * 100}% off.`); } else { setApplied(null); setCodeMsg("That code isn’t valid."); }
  };
  const live = async () => {
    setBusy(true); setFail("");
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines: lines.map(({ handle, colour, size, qty }) => ({ handle, colour, size, qty })), codes: applied ? [applied] : [] }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error); location.assign(j.url);
    } catch (e) { setFail(e instanceof Error && e.message ? e.message : "Checkout didn’t open. Please try again."); setBusy(false); }
  };
  const demo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget; const data = Object.fromEntries(new FormData(form));
    const r = addressSchema.extend({ email: z.email("Enter a full email address.") }).safeParse(data);
    if (!r.success) { const er = fieldErrors(r.error); setErrors(er); form.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus(); return; }
    const order: Order = { id: `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`, date: new Date().toISOString(), demo: true, status: "Demo order, not processed", total, items: lines.map((l) => ({ name: l.product.name, detail: `${l.colourData.name}, ${l.size}`, qty: l.qty, price: l.product.price })) };
    account.set({ orders: [order, ...account.orders] }); clear(); setPlaced(order); scrollTo(0, 0);
  };
  const codeField = <div><label htmlFor="code" className="mb-1.5 block font-medium">Discount code</label><div className="flex"><input id="code" className="field rounded-r-none border-r-0 uppercase" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyCode(); } }} autoComplete="off" /><button type="button" className="btn btn-line rounded-l-none" onClick={applyCode}>Apply</button></div><p role="status" className="mt-1.5 min-h-5 text-sm text-ivory/75">{codeMsg || (mode === "demo" ? "Try JYNDEMO in this demo." : "")}</p></div>;
  const summary = (
    <aside className="lg:sticky lg:top-28 lg:self-start"><h2 className="text-xl font-semibold">Order summary</h2>
      <ul className="mt-5 space-y-4">{lines.map((l) => <li key={l.key} className="grid grid-cols-[4rem_1fr_auto] items-center gap-4"><span className="relative block aspect-[4/5]"><Shot shot={l.colourData.shots[0]} sizes="64px" /></span><span className="min-w-0"><span className="block font-semibold">{l.product.name}</span><span className="text-sm text-ivory/70">{l.colourData.name}, {l.size}, qty {l.qty}</span></span><span className="tabular-nums">{peso(l.product.price * l.qty)}</span></li>)}</ul>
      <div className="mt-7">{codeField}</div>
      <dl className="mt-4 space-y-2 border-t border-ivory/20 pt-5 [&>div]:flex [&>div]:justify-between"><div><dt>Subtotal</dt><dd className="tabular-nums">{peso(sub)}</dd></div>{off > 0 && <div><dt>Discount</dt><dd className="tabular-nums">−{peso(off)}</dd></div>}{mode === "demo" ? <><div><dt>Shipping{rate && `, ${rate.label}`}</dt><dd className="tabular-nums">{rate ? peso(rate.price) : "Choose a province"}</dd></div><div className="pt-2 text-lg font-semibold"><dt>Total</dt><dd className="tabular-nums">{peso(total)}</dd></div></> : <div><dt>Shipping</dt><dd>Calculated next</dd></div>}</dl></aside>
  );
  if (mode === "shopify") return <div className="wrap grid gap-12 pb-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20"><div><p className="max-w-[46ch] text-lg text-ivory/85">You’ll enter your address and pay on our secure Shopify checkout. The payment methods shown there are the ones we accept.</p><button className="btn btn-solid mt-7 w-full sm:w-auto" onClick={live} disabled={busy}>{busy ? "Opening checkout" : "Continue to secure checkout"}</button>{fail && <p role="alert" className="mt-3 text-[#ef9a9e]">{fail}</p>}</div>{summary}</div>;
  return (
    <div className="wrap grid gap-14 pb-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <form onSubmit={demo} noValidate className="space-y-10">
        <p className="bg-ivory px-5 py-4 text-obsidian"><strong>Demo checkout.</strong> No payment provider is connected. You can walk through every step, but no money moves and nothing ships.</p>
        <section><h2 className="mb-4 text-xl font-semibold">Contact</h2><Field name="email" label="Email" type="email" autoComplete="email" defaultValue={account.email} error={errors.email} /></section>
        <section><h2 className="mb-4 text-xl font-semibold">Delivery address</h2><AddressFields errors={errors} value={saved} onProvince={setProvince} /></section>
        <section><h2 className="mb-3 text-xl font-semibold">Shipping method</h2>{rate ? <p className="flex justify-between border border-ivory px-4 py-3.5"><span>Standard to {rate.label}<span className="block text-sm text-ivory/70">{rate.eta}</span></span><span className="tabular-nums">{peso(rate.price)}</span></p> : <p className="text-ivory/70">Choose a province to see the rate.</p>}<OwnerNote>rates and delivery times are samples.</OwnerNote></section>
        <section><h2 className="mb-3 text-xl font-semibold">Payment</h2><p className="text-ivory/80">No methods are available yet. GCash, Maya, cards and cash on delivery appear here once each one is set up with a provider.</p></section>
        <button className="btn btn-solid w-full">Place demo order</button>
      </form>{summary}
    </div>
  );
}
