"use client";
import { startTransition, useActionState } from "react";
import { subscribe } from "@/lib/forms";
export function Newsletter() {
  const [state, action, busy] = useActionState(subscribe, null);
  return (
    <form onSubmit={(ev) => { ev.preventDefault(); const d = new FormData(ev.currentTarget); startTransition(() => action(d)); }} noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <h2 className="display text-[clamp(1.6rem,3vw,2.5rem)]">Hear about the next sign first</h2>
      <p className="mt-3 max-w-[42ch] text-ivory/70">One email when a new drop goes live. Nothing in between.</p>
      <div className="mt-6 flex max-w-md">
        <label className="sr-only" htmlFor="nl">Email address</label>
        <input id="nl" name="email" type="email" autoComplete="email" placeholder="Email address" className="field rounded-r-none border-r-0" aria-invalid={state?.ok === false || undefined} aria-describedby="nl-s" required />
        <button className="btn btn-solid shrink-0 rounded-l-none" disabled={busy}>{busy ? "Sending" : "Sign up"}</button>
      </div>
      <p id="nl-s" role="status" className={`mt-2 min-h-6 text-sm ${state?.ok ? "text-ivory" : "text-[#ef9a9e]"}`}>{state?.message}</p>
    </form>
  );
}
