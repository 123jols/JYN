"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { peso } from "@/lib/shop";
import type { Shot } from "@/lib/types";

export type LineupItem = { href: string; name: string; price: number; shots: [Shot, Shot] };
const COUNT = 10;
/** u runs from -1 to 1 across the loop; garments near the edges sit closer to the viewer. */
function pose(i: number, offset: number, spread: number, time: number) {
  const u = ((((i / COUNT + offset) % 1) + 1) % 1) * 2 - 1;
  const bob = Math.sin(time * 0.8 + i * 1.9);
  return `translate3d(${(u * spread).toFixed(2)}vw, ${(u * u * 26 + bob * 6).toFixed(1)}px, ${(u * u * 330).toFixed(0)}px) rotateY(${(-u * 44).toFixed(1)}deg) rotateZ(${(Math.sin(time * 0.5 + i * 2.7) * 1.7).toFixed(2)}deg)`;
}

export function Lineup({ items }: { items: LineupItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const list = Array.from({ length: COUNT }, (_, i) => items[i % items.length]);
  useEffect(() => {
    const el = root.current!;
    const cards = [...el.querySelectorAll<HTMLElement>("a")];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let spread = 72, offset = 0, speed = 0, held = false, over = false, startX = 0, lastX = 0, dragged = false, tilt = 0, aim = 0, raf = 0, prev = performance.now(), visible = true;
    const size = () => { spread = innerWidth < 640 ? 158 : innerWidth < 1024 ? 104 : 72; if (still.matches) paint(0); };
    const paint = (t: number) => cards.forEach((c, i) => { c.style.transform = pose(i, offset, spread, t); });
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (!held) { speed += ((over ? 0 : 0.011) - speed) * Math.min(1, dt * 3); offset += speed * dt; }
      tilt += (aim - tilt) * Math.min(1, dt * 4);
      el.style.setProperty("perspective-origin", `${50 + tilt * 9}% 46%`);
      paint(now / 1000);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const down = (e: PointerEvent) => { if (e.button) return; held = true; dragged = false; startX = lastX = e.clientX; };
    const move = (e: PointerEvent) => {
      aim = (e.clientX / innerWidth) * 2 - 1;
      if (!held) return;
      const d = (e.clientX - lastX) / innerWidth; lastX = e.clientX;
      if (Math.abs(e.clientX - startX) > 7) dragged = true;
      const step = (d * 100) / (spread * 2); offset += step; speed = Math.max(-0.5, Math.min(0.5, step * 55));
      if (still.matches) paint(0);
    };
    const up = () => { held = false; };
    const click = (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") over = true; };
    const leave = () => { over = false; };
    const focus = (e: FocusEvent) => { const i = cards.indexOf(e.target as HTMLElement); if (i >= 0 && (e.target as HTMLElement).matches(":focus-visible")) { over = true; offset = 0.5 - i / COUNT; paint(0); } };
    const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !still.matches) { prev = performance.now(); raf = requestAnimationFrame(frame); } });
    size(); if (!still.matches) raf = requestAnimationFrame(frame);
    io.observe(el);
    addEventListener("resize", size); addEventListener("pointermove", move, { passive: true }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    el.addEventListener("pointerdown", down); el.addEventListener("click", click, true); el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave); el.addEventListener("focusin", focus); el.addEventListener("focusout", leave);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
      el.removeEventListener("pointerdown", down); el.removeEventListener("click", click, true); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave); el.removeEventListener("focusin", focus); el.removeEventListener("focusout", leave); };
  }, []);
  return (
    <div ref={root} className="lineup absolute inset-0" role="group" aria-label="Drop 001 tees. Drag to browse.">
      {list.map((p, i) => (
        <Link key={i} href={p.href} draggable={false} aria-label={`${p.name}, ${peso(p.price)}`} aria-hidden={i >= items.length || undefined} tabIndex={i >= items.length ? -1 : undefined} style={{ transform: pose(i, 0, 72, 0) }}>
          <span className="tee">
            {p.shots.map((s, k) => <Image key={k} src={s.src} alt="" width={740} height={800} draggable={false} priority={k === 0 && i > 2 && i < 8} sizes="(min-width: 1024px) 24vw, 56vw" />)}
          </span>
        </Link>
      ))}
    </div>
  );
}
