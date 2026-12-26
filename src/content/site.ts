/** Everything the owner is likely to edit. `needsApproval` marks sample values. */
export const site = {
  name: "JYN",
  concept: "Between Earth & Stars",
  description:
    "JYN is independent streetwear from the Philippines. Heavy tees drawn from mountains and the zodiac.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100",
  drop: "JYN Originals — Drop 001",
  /** Leave a link empty to hide it from the footer. */
  social: { Instagram: "", Facebook: "https://www.facebook.com/profile.php?id=61587152270370", TikTok: "" },
  supportEmail: "justyourneedofficial@gmail.com",
};

/** Sample shipping rates in PHP. Needs owner approval before launch. */
export const shippingRates = [
  { id: "ncr", label: "Metro Manila", price: 99, eta: "2–4 working days" },
  { id: "luzon", label: "Luzon", price: 129, eta: "3–6 working days" },
  { id: "visayas", label: "Visayas", price: 149, eta: "4–8 working days" },
  { id: "mindanao", label: "Mindanao", price: 159, eta: "4–8 working days" },
] as const;

/** Codes accepted by the demo checkout only. Real codes live in Shopify. */
export const demoDiscounts: Record<string, number> = { JYNDEMO: 0.1 };

export const nav = [
  { label: "New Arrivals", href: "/new-arrivals" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All products", href: "/shop" },
      { label: "Graphic tees", href: "/shop?category=graphic-tee" },
      { label: "Essentials", href: "/shop?category=essential" },
      { label: "Size guide", href: "/size-guide" },
    ],
  },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "Adventure Awaits", href: "/collections/adventure-awaits" },
      { label: "Gemini", href: "/collections/gemini" },
      { label: "Pisces × Capricorn", href: "/collections/pisces-capricorn" },
      { label: "Originals", href: "/collections/originals" },
    ],
  },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our Story", href: "/about" },
] as { label: string; href: string; children?: { label: string; href: string }[] }[];
