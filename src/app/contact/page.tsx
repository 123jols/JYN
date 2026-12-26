import type { Metadata } from "next";
import { OwnerNote, PageHead } from "@/components/bits";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Contact" };
export default function Page() { return <><PageHead title="Contact">Questions about an order, a size or a collaboration.</PageHead><div className="wrap pb-28"><div className="max-w-3xl"><ContactForm />{site.supportEmail ? <p className="mt-8">Or email <a className="link-line" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a></p> : <OwnerNote>add the support email in src/content/site.ts and connect the form.</OwnerNote>}</div></div></>; }
