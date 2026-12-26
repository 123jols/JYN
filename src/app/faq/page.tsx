import type { Metadata } from "next";
import { Acc, OwnerNote, PageHead } from "@/components/bits";
export const metadata: Metadata = { title: "Questions" };
const qa: [string, string][] = [
  ["How do the tees fit?", "Oversized, with dropped shoulders. Take your usual size for the full drape, or go one down for a closer fit. The size guide compares against a tee you already own."],
  ["Is the design on the front or the back?", "Graphic tees carry the full artwork on the back and the JYN logo on the chest."],
  ["Where do you ship?", "Across the Philippines. Rates by region are on the shipping page."],
  ["How do I wash a printed tee?", "Cold water, inside out, with similar colours. Hang it to dry and keep the iron off the print."],
  ["When is my sign coming?", "Gemini, Pisces and Capricorn are out now. Sign up in the footer and we’ll email when the next one is drawn."],
];
export default function Page() { return <><PageHead title="Questions" /><div className="wrap pb-28"><div className="max-w-3xl border-t border-ivory/20">{qa.map(([q, a]) => <Acc key={q} title={q}><p>{a}</p></Acc>)}<OwnerNote>check these answers against how you actually fulfil orders.</OwnerNote></div></div></>; }
