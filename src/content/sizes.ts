import type { Size } from "@/lib/types";
/** SAMPLE garment measurements in centimetres. Measure the real tees and replace before launch. */
export const chart: Record<Size, { chest: number; length: number; shoulder: number; sleeve: number }> = {
  XS: { chest: 52, length: 67, shoulder: 49, sleeve: 21 }, S: { chest: 55, length: 70, shoulder: 51, sleeve: 22 }, M: { chest: 58, length: 73, shoulder: 53, sleeve: 23 },
  L: { chest: 61, length: 76, shoulder: 55, sleeve: 24 }, XL: { chest: 64, length: 79, shoulder: 57, sleeve: 25 }, XXL: { chest: 67, length: 82, shoulder: 59, sleeve: 26 },
};
