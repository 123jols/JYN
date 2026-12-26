import type { Metadata } from "next";
import { OwnerNote, PageHead } from "@/components/bits";
export const metadata: Metadata = { title: "Terms and conditions" };
export default function Page() {
  return (
    <>
      <PageHead title="Terms and conditions" />
      <div className="wrap pb-28"><div className="prose [&>h2:first-child]:mt-0">
        <h2>Orders</h2>
        <p>An order is accepted once we confirm it by email. If something is out of stock after you pay, we refund it in full.</p>
        <h2>Prices</h2>
        <p>Prices are in Philippine pesos. Shipping is added at checkout.</p>
        <h2>Colours</h2>
        <p>We photograph and prepare images as accurately as we can. Screens vary, and washed tees differ slightly from piece to piece.</p>
        <h2>Artwork</h2>
        <p>The JYN name, logo and graphics belong to JYN. Please don’t reproduce them without written permission.</p>
        <h2>Law</h2>
        <p>These terms follow the laws of the Republic of the Philippines.</p>
        <OwnerNote>this is a draft. Add your registered business name and address, and have it reviewed.</OwnerNote>
      </div></div>
    </>
  );
}
