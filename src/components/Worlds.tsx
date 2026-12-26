import Image from "next/image";
import Link from "next/link";

export function Worlds() {
  return (
    <section aria-labelledby="worlds">
      <h2 id="worlds" className="wrap display pt-24 pb-10 text-[clamp(2.2rem,7vw,6rem)] md:pt-36 md:pb-14" data-reveal>Choose your world</h2>
      <div className="worlds">
        <div className="world bg-[#0c1f1a]">
          <Image src="/scene/dolomites.webp" alt="" fill sizes="(min-width: 900px) 60vw, 100vw" className="-z-10 object-cover object-[38%_50%] opacity-75" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-forest/45 to-forest/20" />
          <Image src="/products/adventure-black-back.webp" alt="Black Adventure Awaits tee with flame print" width={740} height={800} sizes="(min-width: 900px) 34vw, 80vw" className="garment absolute top-[7%] left-1/2 w-[min(74%,26rem)] -translate-x-1/2 md:top-[9%] md:w-[min(62%,30svh+9rem)]" />
          <div className="absolute bottom-0 left-1/2 -z-[5] w-[70rem] -translate-x-[34%] opacity-90"><Image src="/scene/camp.webp" alt="" width={2400} height={800} sizes="70rem" /></div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian via-obsidian/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 pb-9 md:p-12">
            <h3 className="display text-[clamp(1.9rem,8.6vw,2.6rem)] md:text-[clamp(1.75rem,3.5vw,4rem)]">Adventure<br />Awaits</h3>
            <p className="mt-4 font-type text-lg">Where the fire burns and adventure begins.</p>
            <div className="more"><p className="max-w-[38ch] overflow-clip text-ivory/80"><span className="block pt-3">Tent, compass, pine and an unmarked map. Black with flame, white, washed charcoal and forest.</span></p></div>
            <Link href="/collections/adventure-awaits" className="btn btn-solid mt-6">Explore Earth</Link>
          </div>
        </div>
        <div className="world bg-[#0a161c]">
          <Image src="/scene/stars.webp" alt="" fill sizes="(min-width: 900px) 60vw, 100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-celestial/50 to-celestial/20" />
          <div className="absolute top-[4%] left-1/2 -z-[5] w-[112%] -translate-x-1/2 md:top-[4%] md:w-[min(98%,48rem)]"><Image src="/scene/sculpture.webp" alt="" width={1320} height={930} sizes="(min-width: 900px) 60vw, 150vw" /></div>
          <Image src="/products/gemini-ivory-back.webp" alt="Ivory Gemini tee with marble faces and constellation print" width={740} height={800} sizes="(min-width: 900px) 34vw, 80vw" className="garment absolute top-[20%] left-1/2 w-[min(74%,26rem)] -translate-x-1/2 md:top-[25%] md:w-[min(62%,30svh+9rem)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian via-obsidian/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 pb-9 md:p-12">
            <h3 className="display text-[clamp(1.9rem,8.6vw,2.6rem)] text-[#c4343b] md:text-[clamp(1.75rem,3.5vw,4rem)]">Gemini</h3>
            <p className="mt-4 font-type text-lg">Born to confuse. Destined to amuse.</p>
            <div className="more"><p className="max-w-[38ch] overflow-clip text-ivory/80"><span className="block pt-3">Green marble faces ivory, with the twins’ constellation between them. The first sign of the JYN zodiac.</span></p></div>
            <Link href="/collections/gemini" className="btn btn-solid mt-6">Explore Stars</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
