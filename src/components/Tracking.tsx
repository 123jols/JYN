"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { liveAccounts, supabase, useLocalAccount, type Order } from "@/lib/account";
import { useMounted } from "@/lib/store";
import { Field } from "./AddressFields";
export function Tracking() {
  const preset = useSearchParams().get("order") ?? ""; const mounted = useMounted(); const local = useLocalAccount((s) => s.orders);
  const [found, setFound] = useState<Order | null | undefined>(); const [err, setErr] = useState("");
  if (!mounted) return <div className="min-h-[50vh]" />;
  return (
    <div className="wrap max-w-[104rem] pb-28"><form className="max-w-lg" onSubmit={async (e) => { e.preventDefault(); const id = String(new FormData(e.currentTarget).get("order")).trim().toUpperCase(); setErr(id ? "" : "Enter your order number."); if (!id) return; const hit = local.find((o) => o.id === id); if (hit || !liveAccounts) return setFound(hit ?? null); const { data } = await (await supabase()).from("orders").select("*").eq("id", id).maybeSingle(); setFound(data as Order | null); }}>
      <Field name="order" label="Order number" defaultValue={preset} error={err} hint="It’s in your confirmation email." /><button className="btn btn-solid mt-5">Track order</button></form>
      <div role="status" className="mt-10 max-w-lg">{found && <><h2 className="text-xl font-semibold">{found.id}</h2><p className="mt-1 text-ivory/80">{found.status}. Placed {new Date(found.date).toLocaleDateString("en-PH", { dateStyle: "long" })}.</p></>}{found === null && <p className="text-ivory/80">No order with that number here. Check the number{liveAccounts ? ", or sign in to the account you ordered with" : ". Courier tracking isn’t connected yet, so only demo orders from this device appear"}.</p>}</div></div>
  );
}
