import type { ReactNode, InputHTMLAttributes } from "react";
import { allProvinces } from "@/content/ph";
import type { Address } from "@/lib/address";

export function Field({ label, error, hint, className = "", children, ...p }: { label: string; error?: string; hint?: string; children?: (a: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, "children">) {
  const id = `f-${p.name}`;
  const a = { id, "aria-invalid": error ? (true as const) : undefined, "aria-describedby": error || hint ? `${id}-m` : undefined };
  return <div className={className}><label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>{children ? children(a) : <input {...p} {...a} className="field" />}{(error || hint) && <p id={`${id}-m`} className={`mt-1.5 text-sm ${error ? "text-[#ef9a9e]" : "text-ivory/65"}`}>{error ?? hint}</p>}</div>;
}
export function AddressFields({ errors, value, onProvince }: { errors: Record<string, string>; value?: Partial<Address>; onProvince?: (p: string) => void }) {
  return (
    <div key={value?.street} className="grid gap-4 sm:grid-cols-2">
      <Field name="name" label="Full name" autoComplete="name" defaultValue={value?.name} error={errors.name} />
      <Field name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="0917 123 4567" defaultValue={value?.phone} error={errors.phone} />
      <Field className="sm:col-span-2" name="street" label="House number and street" autoComplete="address-line1" defaultValue={value?.street} error={errors.street} />
      <Field name="barangay" label="Barangay" autoComplete="address-level3" defaultValue={value?.barangay} error={errors.barangay} />
      <Field name="city" label="City or municipality" autoComplete="address-level2" defaultValue={value?.city} error={errors.city} />
      <Field name="province" label="Province" error={errors.province}>{(a) => <select {...a} name="province" autoComplete="address-level1" defaultValue={value?.province ?? ""} onChange={(e) => onProvince?.(e.target.value)} className="field"><option value="" disabled>Choose</option>{allProvinces.map((p) => <option key={p}>{p}</option>)}</select>}</Field>
      <Field name="postal" label="Postal code" inputMode="numeric" maxLength={4} autoComplete="postal-code" defaultValue={value?.postal} error={errors.postal} />
    </div>
  );
}
