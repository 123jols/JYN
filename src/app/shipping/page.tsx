import type { Metadata } from "next";
import { OwnerNote, PageHead } from "@/components/bits";
import { shippingRates } from "@/content/site";
import { peso } from "@/lib/shop";
export const metadata: Metadata = { title: "Shipping" };
export default function Page() {
  return (
    <>
      <PageHead title="Shipping" />
      <div className="wrap pb-28"><div className="prose [&>h2:first-child]:mt-0">
        <h2>Rates</h2>
        <table className="w-full text-left tabular-nums"><thead><tr className="border-b border-ivory/40"><th className="py-3">Region</th><th>Rate</th><th>Estimate</th></tr></thead><tbody>{shippingRates.map((r) => <tr key={r.id} className="border-b border-ivory/15"><th scope="row" className="py-3 font-medium">{r.label}</th><td>{peso(r.price)}</td><td>{r.eta}</td></tr>)}</tbody></table>
        <h2>After you order</h2>
        <p>We email a confirmation with your order number, then a second email when the parcel is with the courier.</p>
        <h2>Address changes</h2>
        <p>Message us as soon as you spot a mistake. We can change the address until the parcel leaves us.</p>
        <OwnerNote>rates, delivery times and the courier are samples. Edit src/content/site.ts.</OwnerNote>
      </div></div>
    </>
  );
}
