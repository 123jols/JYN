"use client";
import { Icon } from "./icons";
export const ToTop = () => <button className="inline-flex min-h-11 items-center gap-2 font-semibold text-ivory" onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>Back to top <Icon name="up" size={16} /></button>;
