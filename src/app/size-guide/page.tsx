import type { Metadata } from "next";
import { PageHead } from "@/components/bits";
import { SizeGuide } from "@/components/SizeGuide";
export const metadata: Metadata = { title: "Size guide" };
export default function Page() { return <><PageHead title="Size guide">Our tees are cut oversized. Take your usual size for the full drape, or one down for a closer fit.</PageHead><div className="wrap pb-28"><div className="max-w-3xl"><SizeGuide /></div></div></>; }
