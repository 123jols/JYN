import type { Metadata } from "next";
import { PageHead } from "@/components/bits";
import { Lookbook } from "@/components/Lookbook";
export const metadata: Metadata = { title: "Lookbook 001", description: "JYN tees between the tree line and the twins.", openGraph: { images: ["/lookbook/look-pass.webp"] } };
export default function Page() { return <><PageHead title="Lookbook 001" /><Lookbook /></>; }
