import Image from "next/image";
import type { Shot as S } from "@/lib/types";

/** One product view: a cut-out garment on the studio ground, a macro crop of it, or a real photo. */
export function Shot({ shot, sizes, priority, className = "" }: { shot: S; sizes: string; priority?: boolean; className?: string }) {
  const z = shot.zoom;
  return (
    <div className={`absolute inset-0 overflow-clip bg-studio ${className}`}>
      <Image
        src={shot.src} alt={shot.alt} fill priority={priority} quality={z ? 88 : 75}
        sizes={z ? "1480px" : sizes} draggable={false}
        className={shot.kind === "photo" ? "object-cover" : z ? "object-contain" : "garment object-contain p-[5%]"}
        style={z ? { transform: `scale(${z.scale})`, transformOrigin: `${z.x}% ${z.y}%` } : undefined}
      />
    </div>
  );
}
