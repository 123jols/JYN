import type { Metadata } from "next";
import { OwnerNote, PageHead } from "@/components/bits";
export const metadata: Metadata = { title: "Returns and exchanges" };
export default function Page() {
  return (
    <>
      <PageHead title="Returns and exchanges" />
      <div className="wrap pb-28"><div className="prose [&>h2:first-child]:mt-0">
        <h2>Exchanges</h2>
        <p>If the size is off, message us within 7 days of delivery. The tee needs to be unworn, unwashed and with its tags.</p>
        <h2>Faulty or wrong item</h2>
        <p>Send a photo with your order number. If we made the mistake, we cover the return shipping and send a replacement or a refund.</p>
        <h2>How to start</h2>
        <p>Use the contact page and choose “Returns and exchanges”. Nothing here limits your rights under the Consumer Act of the Philippines.</p>
        <OwnerNote>the 7-day window and who pays for shipping need your approval.</OwnerNote>
      </div></div>
    </>
  );
}
