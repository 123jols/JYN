"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Native modal dialog: focus trap, Escape and inert background come from the browser. */
export function Panel({ open, onClose, side, label, children, className = "" }: { open: boolean; onClose: () => void; side: "right" | "top" | "full" | "sheet" | "centre"; label: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open) return;
    const root = document.documentElement;
    const gap = innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${gap}px`;
    return () => { root.style.overflow = ""; root.style.paddingRight = ""; };
  }, [open]);
  return (
    <dialog ref={ref} aria-label={label} className={`panel ${side} ${className}`} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {children}
    </dialog>
  );
}
