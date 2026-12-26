import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { Wishlist } from "@/components/Lists";
export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };
export default function Page() { return <><PageHead title="Wishlist" /><Suspense fallback={<div className="min-h-[50vh]" />}><Wishlist /></Suspense></>; }
