import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { SearchResults } from "@/components/Lists";
export const metadata: Metadata = { title: "Search", robots: { index: false } };
export default function Page() { return <><PageHead title="Search" /><Suspense fallback={<div className="min-h-[50vh]" />}><SearchResults /></Suspense></>; }
