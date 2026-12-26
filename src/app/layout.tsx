import type { Metadata, Viewport } from "next";
import { Archivo, Dela_Gothic_One, Special_Elite } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import { getCommerce } from "@/lib/commerce";
import "./globals.css";

const body = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--f-body" });
const display = Dela_Gothic_One({ subsets: ["latin"], weight: "400", variable: "--f-display" });
const type = Special_Elite({ subsets: ["latin"], weight: "400", variable: "--f-type" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "JYN — Between Earth & Stars", template: "%s — JYN" },
  description: site.description,
  openGraph: { siteName: "JYN", type: "website", locale: "en_PH", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "JYN tees floating over a night mountain range" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#080909", viewportFit: "cover" };

/* Runs before paint: enables scroll reveals and plays the intro once per browser session. */
const boot = `(function(){var h=document.documentElement;h.dataset.js="";try{if(location.pathname==="${process.env.NEXT_PUBLIC_BASE_PATH}/"&&!sessionStorage.jynIntro&&!matchMedia("(prefers-reduced-motion: reduce)").matches){h.dataset.intro="";sessionStorage.jynIntro=1}}catch(e){}})()`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const commerce = await getCommerce();
  return (
    <html lang="en-PH" className={`${body.variable} ${display.variable} ${type.variable}`} style={{ "--grain": `url(${process.env.NEXT_PUBLIC_BASE_PATH}/scene/grain.png)` } as CSSProperties} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <a href="#main" className="fixed top-2 left-2 z-[100] -translate-y-20 bg-ivory px-4 py-3 font-semibold text-obsidian focus:translate-y-0">Skip to content</a>
        <Providers value={commerce}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
