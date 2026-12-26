import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { Checkout } from "@/components/Checkout";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export default function Page() { return <><PageHead title="Checkout" /><Suspense fallback={<div className="min-h-[50vh]" />}><Checkout /></Suspense></>; }
