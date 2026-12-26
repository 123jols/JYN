import { NextResponse } from "next/server";
import { z } from "zod";
import { createCheckout, getCommerce, shopifyEnabled } from "@/lib/commerce";
import { SIZES } from "@/lib/types";

const Body = z.object({
  lines: z.array(z.object({ handle: z.string().max(200), colour: z.string().max(80), size: z.enum(SIZES), qty: z.number().int().min(1).max(10) })).min(1).max(50),
  codes: z.array(z.string().trim().max(64)).max(3).default([]),
});
export async function POST(req: Request) {
  if (!shopifyEnabled) return NextResponse.json({ error: "Shopify isn’t connected, so only the demo checkout is available." }, { status: 503 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Your bag couldn’t be read. Refresh and try again." }, { status: 400 });
  const { products } = await getCommerce();
  const lines = [];
  // Prices and variant ids always come from the catalogue, never from the browser.
  for (const l of body.data.lines) {
    const p = products.find((x) => x.handle === l.handle); const c = p?.colours.find((x) => x.id === l.colour); const id = c?.variantIds?.[l.size];
    if (!id || c.soldOut.includes(l.size)) return NextResponse.json({ error: `${p?.name ?? "An item"} in size ${l.size} just sold out. Remove it to continue.` }, { status: 409 });
    lines.push({ merchandiseId: id, quantity: l.qty });
  }
  try { return NextResponse.json({ url: await createCheckout(lines, body.data.codes) }); }
  catch (e) { console.error("checkout", e); return NextResponse.json({ error: "Checkout didn’t open. Please try again in a minute." }, { status: 502 }); }
}
