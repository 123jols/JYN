"use client";
import { createContext, use, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Commerce } from "@/lib/types";
import { useUI } from "@/lib/store";

const Ctx = createContext<Commerce>({ mode: "demo", products: [] });
export const useCommerce = () => use(Ctx);

export function Providers({ value, children }: { value: Commerce; children: ReactNode }) {
  const path = usePathname();
  const open = useUI((s) => s.open);
  useEffect(() => open(null), [path, open]);
  useEffect(() => {
    // Reveal-on-scroll for server-rendered sections, including ones added later.
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const scan = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach((n) => io.observe(n));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return <Ctx value={value}>{children}</Ctx>;
}
