import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/bits";
import { ShopBrowser } from "@/components/ShopBrowser";
import { getCommerce } from "@/lib/commerce";
export const metadata: Metadata = { title: "Shop all", description: "Every JYN tee: Adventure Awaits, Gemini, Pisces × Capricorn and Originals." };
export default async function Shop() { const { products } = await getCommerce(); return <><PageHead title="Shop all" /><Suspense fallback={<div className="min-h-screen" />}><ShopBrowser products={products} /></Suspense></>; }
