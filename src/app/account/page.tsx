import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { Account } from "@/components/Account";
export const metadata: Metadata = { title: "Account", robots: { index: false } };
export default function Page() { return <><PageHead title="Account" /><Suspense fallback={<div className="min-h-[50vh]" />}><Account /></Suspense></>; }
