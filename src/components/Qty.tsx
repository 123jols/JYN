import { MAX_QTY } from "@/lib/store";
import { Icon } from "./icons";
export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center border border-ivory/35" role="group" aria-label={`Quantity, ${label}`}>
      <button className="grid size-11 place-items-center disabled:opacity-35" disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button>
      <span className="w-7 text-center tabular-nums" aria-live="polite"><span key={value} className="tick">{value}</span></span>
      <button className="grid size-11 place-items-center disabled:opacity-35" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Icon name="plus" size={14} /></button>
    </div>
  );
}
