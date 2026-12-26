import { z } from "zod";
import { site } from "@/content/site";

export type FormState = { ok: boolean; message: string; fields?: Record<string, string> } | null;

/** FormSubmit forwards each message to the support inbox. Its first message asks the owner to activate the form. */
async function deliver(subject: string, data: Record<string, string>, done: string): Promise<FormState> {
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${site.supportEmail}`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: subject, _template: "table", ...data }), signal: AbortSignal.timeout(15000) });
    const j = await r.json();
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message);
    return { ok: true, message: done };
  } catch {
    return { ok: false, message: `That didn’t go through. Please email ${site.supportEmail} instead.` };
  }
}
/** "website" is a hidden field that only bots fill in. */
const read = (form: FormData) => { const { website, ...d } = Object.fromEntries(form) as Record<string, string>; return { bot: Boolean(website), d }; };
const refused: FormState = { ok: false, message: "That didn’t go through. Please try again in a minute." };

export async function subscribe(_: FormState, form: FormData): Promise<FormState> {
  const { bot, d } = read(form); if (bot) return refused;
  const r = z.object({ email: z.email() }).safeParse(d);
  return r.success ? deliver("Newsletter sign-up", r.data, "You’re on the list.") : { ok: false, message: "Enter a full email address, like name@example.com." };
}
export async function contact(_: FormState, form: FormData): Promise<FormState> {
  const { bot, d } = read(form); if (bot) return refused;
  const r = z.object({
    name: z.string().trim().min(1, "Add your name.").max(100), email: z.email("Enter a full email address."),
    topic: z.string().max(60), order: z.string().trim().max(40), message: z.string().trim().min(10, "Write at least a sentence.").max(3000),
  }).safeParse(d);
  if (r.success) return deliver(`${r.data.topic} from ${r.data.name}`, r.data, "Message sent. We’ll reply by email.");
  return { ok: false, message: "Check the marked fields.", fields: Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])) };
}
