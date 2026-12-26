import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { BagPage } from "@/components/Lists";
export const metadata: Metadata = { title: "Your bag", robots: { index: false } };
export default function Page() { return <><PageHead title="Your bag" /><Suspense fallback={<div className="min-h-[50vh]" />}><BagPage /></Suspense></>; }
