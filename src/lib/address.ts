import { z } from "zod";
import { allProvinces } from "@/content/ph";
export const addressSchema = z.object({
  name: z.string().trim().min(2, "Enter the full name for delivery."),
  phone: z.string().trim().transform((s) => s.replace(/[\s()-]/g, "")).pipe(z.string().regex(/^(\+63|0)9\d{9}$/, "Enter a mobile number like 0917 123 4567.")),
  street: z.string().trim().min(4, "Enter the house number and street."),
  barangay: z.string().trim().min(2, "Enter the barangay."),
  city: z.string().trim().min(2, "Enter the city or municipality."),
  province: z.string("Choose a province.").refine((p) => allProvinces.includes(p), "Choose a province."),
  postal: z.string().trim().regex(/^\d{4}$/, "Postal codes have 4 digits."),
});
export type Address = z.infer<typeof addressSchema>;
export const fieldErrors = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.message]));
