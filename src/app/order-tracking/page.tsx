import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { Tracking } from "@/components/Tracking";
export const metadata: Metadata = { title: "Order tracking", robots: { index: false } };
export default function Page() { return <><PageHead title="Order tracking" /><Suspense fallback={<div className="min-h-[50vh]" />}><Tracking /></Suspense></>; }
