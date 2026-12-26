import type { Metadata } from "next";
import { OwnerNote, PageHead } from "@/components/bits";
export const metadata: Metadata = { title: "Privacy" };
export default function Page() {
  return (
    <>
      <PageHead title="Privacy" />
      <div className="wrap pb-28"><div className="prose [&>h2:first-child]:mt-0">
        <h2>What we collect</h2>
        <p>Your name, contact details and delivery address when you order. Your email if you sign up for drops. Your bag, wishlist and recent searches are stored in your own browser.</p>
        <h2>What we use it for</h2>
        <p>Filling your order, answering your messages, and sending drop emails if you asked for them.</p>
        <h2>Who sees it</h2>
        <p>The services that run the store: our commerce platform, payment provider and courier. Messages from our forms reach our inbox through FormSubmit. We do not sell your data.</p>
        <h2>Your rights</h2>
        <p>Under the Data Privacy Act of 2012 (RA 10173) you can ask to see, correct or delete your data. Use the contact page.</p>
        <OwnerNote>this is a draft. Add your registered business name, a data contact and the providers you use, and have it reviewed.</OwnerNote>
      </div></div>
    </>
  );
}
