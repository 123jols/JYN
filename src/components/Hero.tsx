"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { site } from "@/content/site";
import { signs } from "@/content/zodiac";
import { Lineup, type LineupItem } from "./Lineup";

const gemini = signs.find((s) => s.id === "gemini")!;
const d = (s: string) => ({ "--d": s }) as CSSProperties;

export function Hero({ items }: { items: LineupItem[] }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    let stop = () => {};
    let dead = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia(root.current!);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const k = innerWidth < 768 ? 0.5 : 1; // calmer depth on phones
        const tl = gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } });
        tl.to("[data-l=title]", { yPercent: -42 * k, duration: 0.5 }, 0)
          .to("[data-l=title]", { opacity: 0, duration: 0.24 }, 0.12)
          .to("[data-l=tees]", { yPercent: -26 * k }, 0)
          .to("[data-l=stars]", { yPercent: 16 }, 0)
          .to("[data-l=ridge]", { yPercent: 30 * k }, 0)
          .to("[data-l=word]", { yPercent: 46 * k }, 0)
          .to("[data-l=statue]", { yPercent: 9 * k, scale: 1.09, transformOrigin: "50% 100%" }, 0)
          .to("[data-l=wheel]", { yPercent: 15 * k, rotate: 16 }, 0)
          .to("[data-l=left]", { yPercent: -5 * k, xPercent: -5 }, 0)
          .to("[data-l=right]", { yPercent: -9 * k, xPercent: 5 }, 0)
          .to("[data-l=mist]", { xPercent: 5, yPercent: -20 * k }, 0)
          .to("[data-l=camp]", { yPercent: -7 * k }, 0)
          .fromTo("[data-l=line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.42, stagger: 0.012 }, 0.02);
      });
      stop = () => mm.revert();
    })();
    return () => { dead = true; stop(); };
  }, []);

  return (
    <section ref={root} className="scene grain" aria-label="JYN Originals, Drop 001">
      <div data-l="stars" className="layer inset-x-0 top-0 h-[70%]"><Image src="/scene/stars.webp" alt="" fill sizes="100vw" className="object-cover opacity-80" /></div>

      {/* Gemini constellation, drawn as you scroll */}
      <svg viewBox="0 0 100 100" aria-hidden className="layer top-[3%] right-[-16vw] z-[1] w-[78vw] opacity-60 md:right-[2vw] md:w-[30vw]" fill="none">
        {gemini.lines.map(([a, b], i) => <line key={i} data-l="line" pathLength={1} strokeDasharray={1} strokeDashoffset={0} x1={gemini.stars[a][0]} y1={gemini.stars[a][1]} x2={gemini.stars[b][0]} y2={gemini.stars[b][1]} stroke="#ede8db" strokeOpacity={0.5} strokeWidth={0.18} />)}
        {gemini.stars.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * 0.24} fill="#ede8db" />)}
      </svg>

      <div data-l="title" className="layer inset-x-0 top-[calc(env(safe-area-inset-top)+5.75rem)] z-20 px-4 text-center md:top-[max(6rem,12svh)]">
        <p className="enter mb-4 text-[0.9375rem] font-medium md:mb-5" style={d("0.1s")}>{site.drop}</p>
        <h1 className="display text-[clamp(2.05rem,10.6vw,3.4rem)] md:text-[clamp(3rem,min(6.7vw,12svh),8rem)]">
          <span className="mask"><span style={d("0.15s")}>Between Earth</span></span>
          <span className="mask"><span style={d("0.27s")}>&amp; Stars</span></span>
        </h1>
        <Link href="/new-arrivals" className="btn btn-line enter mt-6 md:mt-7" style={d("0.5s")}>Shop the drop</Link>
      </div>

      <div data-l="tees" className="layer enter inset-x-0 top-[25.5rem] z-[18] h-[15rem] [--w:43vw] sm:top-[30rem] sm:h-[18rem] sm:[--w:26vw] md:top-[max(27rem,49svh)] lg:[--w:clamp(9.5rem,min(13vw,23svh),17rem)]" style={d("0.45s")}><Lineup items={items} /></div>

      <div data-l="ridge" className="layer inset-x-0 bottom-[25%] left-[-30%] z-[2] w-[160%] opacity-70 md:bottom-[24%] md:left-0 md:w-full"><Image src="/scene/ridge.webp" alt="" width={2048} height={768} sizes="(min-width: 768px) 100vw, 160vw" /></div>
      <div className="layer bottom-[52%] left-[-10%] z-[3] w-[54vw] opacity-80 md:bottom-[43%] md:left-[-3%] md:w-[27vw]"><div style={{ animation: "drift 90s ease-in-out infinite alternate" }}><Image src="/scene/cloud-a.webp" alt="" width={1008} height={566} sizes="54vw" /></div></div>
      <div className="layer right-[-18%] bottom-[47%] z-[3] w-[58vw] opacity-75 md:right-[-2%] md:bottom-[36%] md:w-[25vw]"><div style={{ animation: "drift-back 110s ease-in-out infinite alternate" }}><Image src="/scene/cloud-b.webp" alt="" width={936} height={674} sizes="58vw" /></div></div>

      {/* Zodiac wheel behind the faces */}
      <div data-l="wheel" className="layer bottom-[19%] left-1/2 z-[4] -ml-[59vw] w-[118vw] md:bottom-[8%] md:-ml-[24vw] md:w-[48vw]">
        <svg viewBox="-100 -100 200 200" aria-hidden fill="none" stroke="#b89a63" className="overflow-visible opacity-75">
          <g style={{ animation: "turn 260s linear infinite" }}>
            <circle r="93" strokeWidth=".22" /><circle r="78" strokeWidth=".16" />
            {Array.from({ length: 72 }, (_, i) => <line key={i} x1="0" x2="0" y1="-93" y2={i % 6 ? -91.4 : -78} strokeWidth=".18" transform={`rotate(${i * 5})`} />)}
            {signs.map((s, i) => <g key={s.id} transform={`rotate(${i * 30 + 15}) translate(0 -85.5) scale(.4) translate(-12 -12)`}><path d={s.glyph} strokeWidth="1.1" /></g>)}
          </g>
        </svg>
      </div>

      <p data-l="word" aria-hidden className="layer display inset-x-0 bottom-[40.5%] z-[5] text-center text-[13.3vw] text-[#a30f17] md:bottom-[34.5%] md:text-[13.4vw]">Originals</p>

      <div data-l="statue" className="layer bottom-[21%] left-1/2 z-[6] -ml-[47vw] w-[94vw] md:bottom-[13.5%] md:-ml-[19.5vw] md:w-[39vw]">
        <Image src="/scene/sculpture.webp" alt="Two marble faces in profile, one dark green and one ivory, both veined with gold" width={1320} height={930} sizes="(min-width: 768px) 40vw, 94vw" priority />
        <svg viewBox="0 0 132 93" aria-hidden className="absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="#c9a766">
          <path d="M-6 52C10 72 122 60 138 34" strokeWidth=".28" /><path d="M6 72C40 82 104 72 129 52" strokeWidth=".18" opacity=".8" />
          <circle r="1.15" fill="#c9a766" stroke="none"><animateMotion dur="26s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keyPoints="0;1;0" keySplines=".45 0 .55 1;.45 0 .55 1" path="M-6 52C10 72 122 60 138 34" /></circle>
        </svg>
      </div>

      <div data-l="left" className="layer bottom-[8%] left-[-50%] z-[7] w-[92vw] md:bottom-[7%] md:left-[-10%] md:w-[47vw]"><Image src="/scene/crags.webp" alt="" width={1600} height={1323} sizes="(min-width: 768px) 47vw, 92vw" /></div>
      <div data-l="right" className="layer right-[-50%] bottom-[7%] z-[7] w-[118vw] md:right-[-6%] md:bottom-[8%] md:w-[50vw]"><Image src="/scene/spire.webp" alt="" width={2000} height={1333} sizes="(min-width: 768px) 50vw, 118vw" /></div>
      <div data-l="mist" className="layer bottom-[14%] left-[-20%] z-[8] w-[140%] opacity-50"><div style={{ animation: "drift 70s ease-in-out infinite alternate" }}><Image src="/scene/mist.webp" alt="" width={1800} height={520} sizes="140vw" /></div></div>

      <div data-l="camp" className="layer bottom-[3%] left-[-42%] z-[9] w-[230%] md:left-0 md:w-full">
        <Image src="/scene/camp.webp" alt="" width={2400} height={800} sizes="(min-width: 768px) 100vw, 230vw" />
        <span aria-hidden className="absolute top-[74.5%] left-[32.3%] block h-[13%] w-[1.7%] -translate-x-1/2 -translate-y-1/2" style={{ animation: "flicker 1.9s ease-in-out infinite", transformOrigin: "50% 90%" }}>
          <span className="absolute inset-x-[-260%] inset-y-[-70%] bg-[radial-gradient(closest-side,rgb(255_140_50/.42),transparent)]" />
          <svg viewBox="0 0 20 34" className="absolute inset-0 h-full w-full overflow-visible blur-[0.6px]"><path d="M10 33C3 33 1 27 4 21c2-4 4-6 4-13 5 4 5 8 6 11 1-1 1-3 1-4 4 6 5 18-5 18Z" fill="#f08a34" /><path d="M10 33c-4 0-5-4-3-8 1-2 2-3 2-7 4 4 6 15 1 15Z" fill="#ffe0a0" /></svg>
        </span>
      </div>
      <div className="layer inset-x-0 bottom-0 z-[10] h-[10%] md:h-[15%] bg-linear-to-b from-transparent via-obsidian/85 to-obsidian to-70%" />
    </section>
  );
}
