"use client";
import { startTransition, useActionState } from "react";
import { contact } from "@/lib/forms";
import { Field } from "./AddressFields";
export function ContactForm() {
  const [s, act, busy] = useActionState(contact, null); const e = s?.fields ?? {};
  if (s?.ok) return <p role="status" className="text-xl">{s.message}</p>;
  return <form onSubmit={(ev) => { ev.preventDefault(); const d = new FormData(ev.currentTarget); startTransition(() => act(d)); }} noValidate className="grid gap-5 sm:grid-cols-2"><input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" /><Field name="name" label="Name" autoComplete="name" error={e.name} /><Field name="email" label="Email" type="email" autoComplete="email" error={e.email} />
    <Field name="topic" label="About">{(a) => <select {...a} name="topic" className="field"><option>An order</option><option>Sizing</option><option>Returns and exchanges</option><option>Collaboration</option><option>Something else</option></select>}</Field><Field name="order" label="Order number (optional)" />
    <Field className="sm:col-span-2" name="message" label="Message" error={e.message}>{(a) => <textarea {...a} name="message" rows={6} className="field" />}</Field>
    <div className="sm:col-span-2"><button className="btn btn-solid" disabled={busy}>{busy ? "Sending" : "Send message"}</button>{s && <p role="alert" className="mt-3 text-[#ef9a9e]">{s.message}</p>}</div></form>;
}
