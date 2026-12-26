import type { Collection, Colour, Product, Shot } from "@/lib/types";

/* Sample catalogue. Names and sold-out sizes are placeholders to edit.
   Garment images are built by pipeline/garments.py from the owner's photos. */
/** Every tee is the same price, in PHP. Put a number on a product below to price it differently. */
const TEE_PRICE = 359;
const P = "/products/";
const garment = (file: string, alt: string): Shot => ({ src: `${P}${file}.webp`, alt, kind: "garment" });
const close = (file: string, alt: string, x: number, y: number, scale: number): Shot => ({ ...garment(file, alt), zoom: { x, y, scale } });
const photo = (file: string, alt: string): Shot => ({ src: `/lookbook/${file}.webp`, alt, kind: "photo" });

const HEX = { white: "#f3f2ef", black: "#17181a", ivory: "#e6dcc6", charcoal: "#45474b", forest: "#24402f" };
const NAME = { white: "White", black: "Black", ivory: "Ivory", charcoal: "Washed Charcoal", forest: "Forest Green" };
type C = keyof typeof HEX;

function colour(design: string, c: C, title: string, extra: Shot[] = [], soldOut: Colour["soldOut"] = []): Colour {
  const n = NAME[c];
  const plain = design === "tee";
  const back = garment(`${design}-${c}-back`, plain ? `${n} JYN tee, back` : `${n} tee with the ${title} back print`);
  const front = garment(`tee-${c}-front`, `${n} tee with the JYN logo on the chest, front`);
  const macro = plain
    ? close(`tee-${c}-front`, `Close-up of the JYN chest logo on ${n.toLowerCase()} cotton`, 50, 26, 4)
    : close(`${design}-${c}-back`, `Close-up of the ${title} print`, 50, 42, 2.1);
  const fabric: Shot = { src: `${P}fabric-${c}.webp`, alt: `Close-up of the ${n.toLowerCase()} cotton and collar rib`, kind: "photo" };
  return { id: c, name: n, hex: HEX[c], shots: [...(plain ? [front, back] : [back, front]), macro, fabric, ...extra], soldOut };
}

const base = ["Oversized fit with dropped shoulders", "Ribbed crew neck", "JYN logo on the chest"];

export const products: Product[] = [
  {
    handle: "adventure-awaits-oversized-tee", name: "Adventure Awaits Oversized Tee", price: TEE_PRICE,
    collection: "adventure-awaits", category: "graphic-tee", isNew: true, order: 8,
    description: "A tent, a fire and a map with no route marked. The full Adventure Awaits artwork on the back, the JYN logo on the chest. The black edition sets the camp inside a ring of flame.",
    details: [...base, "Full Adventure Awaits back print"],
    colours: [
      colour("adventure", "black", "Adventure Awaits", [photo("photo-adventure-backs", "Both colours of the Adventure Awaits tee on hangers")]),
      colour("adventure", "white", "Adventure Awaits", [photo("photo-adventure-backs", "Both colours of the Adventure Awaits tee on hangers")]),
    ],
  },
  {
    handle: "gemini-oversized-tee", name: "Gemini Oversized Tee", price: TEE_PRICE,
    collection: "gemini", category: "graphic-tee", isNew: true, order: 7,
    description: "Two faces, green marble and ivory, held apart by one line of gold. Born to confuse. Destined to amuse.",
    details: [...base, "Full-colour Gemini back print with constellation"],
    colours: [colour("gemini", "ivory", "Gemini"), colour("gemini", "white", "Gemini")],
  },
  {
    handle: "pisces-capricorn-tee", name: "Pisces × Capricorn Tee", price: TEE_PRICE,
    collection: "pisces-capricorn", category: "graphic-tee", isNew: true, order: 6,
    description: "The sea-goat and the two fish share one back print. Water below, mountain above, blackletter on both sides.",
    details: [...base, "Pisces × Capricorn back print"],
    colours: [
      colour("pisces", "black", "Pisces × Capricorn", [photo("photo-pisces-b", "Both colours of the Pisces × Capricorn tee on hangers")]),
      colour("pisces", "white", "Pisces × Capricorn", [photo("photo-pisces-b", "Both colours of the Pisces × Capricorn tee on hangers")]),
    ],
  },
  {
    handle: "gemini-vintage-black-tee", name: "Gemini Vintage Black Tee", price: TEE_PRICE,
    collection: "gemini", category: "graphic-tee", isNew: true, order: 5,
    description: "Gemini after dark. The same marble faces, with the constellation and lettering turned ivory so they read against black.",
    details: [...base, "Full-colour Gemini back print, dark-cloth version"],
    colours: [colour("gemini", "black", "Gemini", [], ["XS"])],
  },
  {
    handle: "adventure-awaits-washed-tee", name: "Adventure Awaits Washed Tee", price: TEE_PRICE,
    collection: "adventure-awaits", category: "graphic-tee", isNew: false, order: 4,
    description: "The camp artwork in ivory on washed charcoal. Looks like it has already been up the mountain.",
    details: [...base, "Ivory Adventure Awaits back print", "Mottled wash, so each piece varies"],
    colours: [colour("adventure", "charcoal", "Adventure Awaits")],
  },
  {
    handle: "adventure-awaits-forest-tee", name: "Adventure Awaits Forest Tee", price: TEE_PRICE,
    collection: "adventure-awaits", category: "graphic-tee", isNew: false, order: 3,
    description: "Ivory ink on deep pine green. Made for the hour before the fire is lit.",
    details: [...base, "Ivory Adventure Awaits back print"],
    colours: [colour("adventure", "forest", "Adventure Awaits", [], ["XXL"])],
  },
  {
    handle: "jyn-essential-logo-tee", name: "JYN Essential Logo Tee", price: TEE_PRICE,
    collection: "originals", category: "essential", isNew: false, order: 2,
    description: "The logo, the cut, nothing else.",
    details: [...base, "Clean back"],
    colours: [
      colour("tee", "white", "JYN", [photo("photo-logo-fronts", "Both colours of the JYN logo tee on hangers")]),
      colour("tee", "black", "JYN", [photo("photo-logo-fronts", "Both colours of the JYN logo tee on hangers")]),
    ],
  },
  {
    handle: "jyn-heavyweight-tee", name: "JYN Heavyweight Tee", price: TEE_PRICE,
    collection: "originals", category: "essential", isNew: false, order: 1,
    description: "The essential tee in three landscape colours: ash, pine and bone.",
    details: [...base, "Clean back"],
    colours: [colour("tee", "forest", "JYN"), colour("tee", "charcoal", "JYN"), colour("tee", "ivory", "JYN", [], ["XS", "S", "M", "L", "XL", "XXL"])],
  },
];

export const collections: Collection[] = [
  { handle: "adventure-awaits", name: "Adventure Awaits", tagline: "Where the fire burns and adventure begins.", world: "earth", intro: "Pine, canvas, compass, smoke. The Earth half of JYN." },
  { handle: "gemini", name: "Gemini", tagline: "Born to confuse. Destined to amuse.", world: "stars", intro: "Two faces cut from different stone. The first sign in the JYN zodiac." },
  { handle: "pisces-capricorn", name: "Pisces × Capricorn", tagline: "Two signs, one back print.", world: "stars", intro: "Half mountain goat, half sea. The sign where Earth and Stars meet." },
  { handle: "originals", name: "Originals", tagline: "The logo and the cut.", world: "both", intro: "Clean tees with the JYN mark on the chest." },
];
