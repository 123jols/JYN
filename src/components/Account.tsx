"use client";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { liveAccounts, supabase, useLocalAccount, type Order, type SavedAddress } from "@/lib/account";
import { addressSchema, fieldErrors } from "@/lib/address";
import { peso } from "@/lib/shop";
import { useMounted } from "@/lib/store";
import { AddressFields, Field } from "./AddressFields";

type User = { email: string; name: string };
const val = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; };

export function Account() {
  const mounted = useMounted();
  if (!mounted) return <div className="min-h-[60vh]" />;
  return <div className="wrap pb-28">{liveAccounts ? <Live /> : <Device />}</div>;
}
function Device() {
  const a = useLocalAccount(); const [err, setErr] = useState("");
  if (!a.email) return (
    <div className="max-w-lg"><p className="bg-ivory px-5 py-4 text-obsidian"><strong>Demo account.</strong> Sign-in isn’t connected yet. This creates a profile on this device only, so there is no password.</p>
      <form className="mt-7 space-y-4" noValidate onSubmit={(e) => { const v = val(e); if (!/^\S+@\S+\.\S+$/.test(v.email)) return setErr("Enter a full email address."); a.set({ email: v.email, name: v.fullname }); }}>
        <Field name="fullname" label="Name" autoComplete="name" /><Field name="email" label="Email" type="email" autoComplete="email" error={err} /><button className="btn btn-solid w-full">Create device profile</button></form></div>
  );
  return <Dash user={a} orders={a.orders} addresses={a.addresses} saveName={async (name) => a.set({ name })} saveAddress={async (x) => a.set({ addresses: [{ ...x, id: crypto.randomUUID() }, ...a.addresses] })} removeAddress={async (id) => a.set({ addresses: a.addresses.filter((x) => x.id !== id) })} logout={async () => a.set({ email: "", name: "", addresses: [], orders: [] })} logoutLabel="Delete device profile" />;
}
function Live() {
  const [user, setUser] = useState<User | null | undefined>(); const [recovering, setRecovering] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]); const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [tab, setTab] = useState<"in" | "up" | "forgot">("in"); const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const s = await supabase(); const [o, a] = await Promise.all([s.from("orders").select("*").order("date", { ascending: false }), s.from("addresses").select("*").order("created_at", { ascending: false })]);
    setOrders((o.data ?? []) as Order[]); setAddresses((a.data ?? []) as SavedAddress[]);
  }, []);
  useEffect(() => {
    let off = () => {};
    supabase().then((s) => { const { data } = s.auth.onAuthStateChange((ev, ses) => { if (ev === "PASSWORD_RECOVERY") setRecovering(true); setUser(ses ? { email: ses.user.email ?? "", name: ses.user.user_metadata.name ?? "" } : null); if (ses) setTimeout(load, 0); }); off = () => data.subscription.unsubscribe(); });
    return () => off();
  }, [load]);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    const v = val(e); setBusy(true); setMsg(null); const s = await supabase(); const back = `${location.origin}/account`;
    const r = recovering ? await s.auth.updateUser({ password: v.password }) : tab === "in" ? await s.auth.signInWithPassword({ email: v.email, password: v.password }) : tab === "up" ? await s.auth.signUp({ email: v.email, password: v.password, options: { data: { name: v.fullname }, emailRedirectTo: back } }) : await s.auth.resetPasswordForEmail(v.email, { redirectTo: back });
    setBusy(false);
    if (r.error) return setMsg({ ok: false, t: tab === "in" && !recovering ? "That email and password don’t match." : r.error.message });
    if (recovering) { setRecovering(false); return; }
    if (tab !== "in") setMsg({ ok: true, t: "Check your email for a link to continue." });
  };
  if (user === undefined) return <p role="status" className="min-h-[50vh] text-ivory/70">Loading your account</p>;
  if (!user || recovering) return (
    <div className="max-w-lg">{!recovering && <div className="mb-7 flex gap-7">{([["in", "Sign in"], ["up", "Create account"]] as const).map(([k, l]) => <button key={k} aria-pressed={tab === k} onClick={() => { setTab(k); setMsg(null); }} className={`min-h-11 text-lg font-semibold ${tab === k ? "underline decoration-1 underline-offset-8" : "text-ivory/60"}`}>{l}</button>)}</div>}
      <form onSubmit={submit} className="space-y-4">{tab === "up" && !recovering && <Field name="fullname" label="Name" autoComplete="name" required />}{!recovering && <Field name="email" label="Email" type="email" autoComplete="email" required />}{(tab !== "forgot" || recovering) && <Field name="password" label={recovering ? "New password" : "Password"} type="password" minLength={8} autoComplete={tab === "in" && !recovering ? "current-password" : "new-password"} hint={tab === "up" || recovering ? "At least 8 characters." : undefined} required />}
        <button className="btn btn-solid w-full" disabled={busy}>{busy ? "One moment" : recovering ? "Save new password" : tab === "in" ? "Sign in" : tab === "up" ? "Create account" : "Email me a reset link"}</button></form>
      {msg && <p role="alert" className={`mt-4 ${msg.ok ? "" : "text-[#ef9a9e]"}`}>{msg.t}</p>}{!recovering && <button className="link-line mt-5" onClick={() => { setTab(tab === "forgot" ? "in" : "forgot"); setMsg(null); }}>{tab === "forgot" ? "Back to sign in" : "Forgot password"}</button>}</div>
  );
  return <Dash user={user} orders={orders} addresses={addresses} logoutLabel="Log out" logout={async () => { await (await supabase()).auth.signOut(); }}
    saveName={async (name) => { const { error } = await (await supabase()).auth.updateUser({ data: { name } }); if (error) throw error; }}
    saveAddress={async (x) => { const { error } = await (await supabase()).from("addresses").insert(x); if (error) throw error; await load(); }}
    removeAddress={async (id) => { await (await supabase()).from("addresses").delete().eq("id", id); await load(); }} />;
}
type D = { user: User; orders: Order[]; addresses: SavedAddress[]; saveName: (n: string) => Promise<void>; saveAddress: (a: Omit<SavedAddress, "id">) => Promise<void>; removeAddress: (id: string) => Promise<void>; logout: () => Promise<void>; logoutLabel: string };
function Dash({ user, orders, addresses, saveName, saveAddress, removeAddress, logout, logoutLabel }: D) {
  const [adding, setAdding] = useState(false); const [errors, setErrors] = useState<Record<string, string>>({}); const [note, setNote] = useState("");
  return (
    <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
      <section><h2 className="text-2xl font-semibold">Orders</h2>{orders.length ? <div className="mt-4 border-t border-ivory/20">{orders.map((o) => (
        <details key={o.id} className="acc"><summary><span>{o.id}<span className="block text-sm font-normal text-ivory/70">{new Date(o.date).toLocaleDateString("en-PH", { dateStyle: "medium" })}, {o.status}</span></span><span className="tabular-nums">{peso(o.total)}</span></summary><ul className="pb-5">{o.items.map((i) => <li key={i.name + i.detail} className="flex justify-between gap-4 py-1.5 text-ivory/85"><span>{i.name}, {i.detail} × {i.qty}</span><span className="tabular-nums">{peso(i.price * i.qty)}</span></li>)}<li className="pt-3"><Link className="link-line" href={`/order-tracking?order=${o.id}`}>Track this order</Link></li></ul></details>))}</div>
        : <p className="mt-3 text-ivory/70">No orders yet. <Link href="/shop" className="link-line text-ivory">Find a tee</Link></p>}</section>
      <div className="space-y-14">
        <section><h2 className="text-2xl font-semibold">Profile</h2><p className="mt-2 text-ivory/70">{user.email}</p><form className="mt-4 flex items-end" onSubmit={async (e) => { const v = val(e); try { await saveName(v.fullname); setNote("Name saved."); } catch { setNote("Couldn’t save. Try again."); } }}><Field className="flex-1" name="fullname" label="Name" autoComplete="name" defaultValue={user.name} /><button className="btn btn-line rounded-l-none border-l-0">Save</button></form><p role="status" className="mt-2 min-h-5 text-sm">{note}</p></section>
        <section><h2 className="text-2xl font-semibold">Addresses</h2><ul className="mt-3 divide-y divide-ivory/15">{addresses.map((a) => <li key={a.id} className="flex justify-between gap-4 py-4"><address className="not-italic text-ivory/85"><span className="font-semibold text-ivory">{a.name}</span><br />{a.street}, {a.barangay}<br />{a.city}, {a.province} {a.postal}<br />{a.phone}</address><button className="link-line self-start" onClick={() => removeAddress(a.id)} aria-label={`Remove address at ${a.street}`}>Remove</button></li>)}</ul>
          {adding ? <form className="mt-4 space-y-5" noValidate onSubmit={async (e) => { const r = addressSchema.safeParse(val(e)); if (!r.success) return setErrors(fieldErrors(r.error)); try { await saveAddress(r.data); setAdding(false); setErrors({}); } catch { setErrors({ street: "Couldn’t save this address. Try again." }); } }}><AddressFields errors={errors} /><div className="flex gap-3"><button className="btn btn-solid">Save address</button><button type="button" className="btn btn-line" onClick={() => setAdding(false)}>Cancel</button></div></form> : <button className="btn btn-line mt-4" onClick={() => setAdding(true)}>Add an address</button>}</section>
        <div className="flex flex-wrap gap-x-8 gap-y-3"><Link href="/wishlist" className="link-line">Wishlist</Link><button className="link-line" onClick={logout}>{logoutLabel}</button></div>
      </div>
    </div>
  );
}
