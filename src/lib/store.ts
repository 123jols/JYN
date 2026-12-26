"use client";
import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Line, Size } from "./types";

export const MAX_QTY = 10;
export const lineKey = (handle: string, colour: string, size: Size) => `${handle}:${colour}:${size}`;
const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.round(n) || 1));

type Shop = {
  lines: Line[];
  wishlist: string[];
  recent: string[];
  searches: string[];
  add: (handle: string, colour: string, size: Size, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  /** Swap a line's colour or size, merging with an identical line if there is one. */
  edit: (key: string, colour: string, size: Size) => void;
  clear: () => void;
  toggleWish: (handle: string) => void;
  view: (handle: string) => void;
  search: (term: string) => void;
  clearSearches: () => void;
};

export const useShop = create<Shop>()(
  persist(
    (set) => ({
      lines: [], wishlist: [], recent: [], searches: [],
      add: (handle, colour, size, qty = 1) =>
        set((s) => {
          const key = lineKey(handle, colour, size);
          return s.lines.some((l) => l.key === key)
            ? { lines: s.lines.map((l) => (l.key === key ? { ...l, qty: clamp(l.qty + qty) } : l)) }
            : { lines: [...s.lines, { key, handle, colour, size, qty: clamp(qty) }] };
        }),
      setQty: (key, qty) => set((s) => ({ lines: s.lines.map((l) => (l.key === key ? { ...l, qty: clamp(qty) } : l)) })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      edit: (key, colour, size) =>
        set((s) => {
          const old = s.lines.find((l) => l.key === key);
          if (!old) return s;
          const next = lineKey(old.handle, colour, size);
          if (next === key) return s;
          const twin = s.lines.find((l) => l.key === next);
          return {
            lines: s.lines.flatMap((l) =>
              l.key === key ? (twin ? [] : [{ ...l, key: next, colour, size }]) : l.key === next ? [{ ...l, qty: clamp(l.qty + old.qty) }] : [l],
            ),
          };
        }),
      clear: () => set({ lines: [] }),
      toggleWish: (h) => set((s) => ({ wishlist: s.wishlist.includes(h) ? s.wishlist.filter((x) => x !== h) : [h, ...s.wishlist] })),
      view: (h) => set((s) => ({ recent: [h, ...s.recent.filter((x) => x !== h)].slice(0, 8) })),
      search: (t) => set((s) => (t.trim().length < 2 ? s : { searches: [t.trim(), ...s.searches.filter((x) => x.toLowerCase() !== t.trim().toLowerCase())].slice(0, 6) })),
      clearSearches: () => set({ searches: [] }),
    }),
    { name: "jyn-shop", version: 1 },
  ),
);

type Panel = "bag" | "search" | "menu" | null;
export const useUI = create<{ panel: Panel; note: string; open: (p: Panel) => void; say: (n: string) => void }>()((set) => ({
  panel: null, note: "",
  open: (panel) => set({ panel }),
  say: (note) => set({ note }),
}));

const none = () => () => {};
/** False during server render and hydration, so stored data never causes a mismatch. */
export const useMounted = () => useSyncExternalStore(none, () => true, () => false);
