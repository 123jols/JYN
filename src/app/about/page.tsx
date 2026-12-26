import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
export const metadata: Metadata = { title: "Our story", description: "Somewhere between the mountains beneath our feet and the stars above us, we find ourselves." };
export default function About() {
  return (
    <article>
      <header className="grain relative isolate flex min-h-svh items-end overflow-clip pb-16 md:pb-24">
        <Image src="/scene/dolomites.webp" alt="Jagged mountains under heavy night cloud" fill priority sizes="100vw" className="-z-10 object-cover object-[52%_50%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/25 to-obsidian/30" />
        <h1 className="wrap display text-[clamp(2.4rem,10.4vw,10rem)]">Between Earth &amp; Stars</h1>
      </header>
      <p className="wrap py-28 md:py-44"><span className="block max-w-[26ch] text-[clamp(1.6rem,4vw,3.4rem)] leading-[1.18] font-semibold tracking-[-0.02em]" data-reveal>Somewhere between the mountains beneath our feet and the stars above us, we find ourselves.</span></p>
      <section className="grid items-center md:grid-cols-2">
        <div className="relative aspect-[4/5]" data-reveal="image"><Image src="/lookbook/look-camp.webp" alt="Adventure Awaits tee above a lit tent at night" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
        <div className="px-4 py-16 md:px-[8vw]"><h2 className="display text-[clamp(1.8rem,4.2vw,4rem)]">The adventure outside</h2><p className="mt-6 max-w-[40ch] text-lg text-ivory/80">JYN explores the contrast between the world we discover and the identity we carry. Earth is the first half: mountains, camp smoke, a map with no route marked.</p><Link href="/collections/adventure-awaits" className="link-line mt-7 inline-block">See Adventure Awaits</Link></div>
      </section>
      <section className="grid items-center md:grid-cols-2">
        <div className="px-4 py-16 max-md:order-2 md:px-[8vw]"><h2 className="display text-[clamp(1.8rem,4.2vw,4rem)]">The universe within</h2><p className="mt-6 max-w-[40ch] text-lg text-ivory/80">Stars is the other half. We draw the zodiac one sign at a time, starting with Gemini, then Pisces and Capricorn together. Nine signs are still waiting.</p><Link href="/collections/gemini" className="link-line mt-7 inline-block">See Gemini</Link></div>
        <div className="relative aspect-[4/5]" data-reveal="image"><Image src="/lookbook/look-twins.webp" alt="Gemini tee in front of green and ivory marble faces" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
      </section>
      <div className="wrap py-28 text-center md:py-44"><p className="display text-[clamp(1.6rem,5vw,4.5rem)]" data-reveal>Which side are you?</p><Link href="/shop" className="btn btn-solid mt-9">Shop all</Link></div>
    </article>
  );
}
