"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Address } from "./address";

/* Accounts. With Supabase configured, sign-in is real and rows are protected by RLS (supabase/schema.sql).
   Without it, a device-only profile stands in. The device profile never asks for or stores a password. */
export type Order = { id: string; date: string; items: { name: string; detail: string; qty: number; price: number }[]; total: number; status: string; demo: boolean };
export type SavedAddress = Address & { id: string };
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const liveAccounts = Boolean(url && key);
let client: Promise<SupabaseClient> | null = null;
export const supabase = () => (client ??= import("@supabase/supabase-js").then((m) => m.createClient(url!, key!)));

type Local = { email: string; name: string; addresses: SavedAddress[]; orders: Order[]; set: (p: Partial<Omit<Local, "set">>) => void };
export const useLocalAccount = create<Local>()(persist((set) => ({ email: "", name: "", addresses: [], orders: [], set: (p) => set(p) }), { name: "jyn-account", version: 1 }));
