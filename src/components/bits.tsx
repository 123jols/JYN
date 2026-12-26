import type { ReactNode } from "react";
import { Icon } from "./icons";

export const PageHead = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="wrap pt-28 pb-10 md:pt-40 md:pb-14">
    <h1 className="display text-[clamp(1.9rem,6.4vw,5.5rem)]">{title}</h1>
    {children && <div className="mt-5 max-w-[56ch] text-lg text-ivory/75">{children}</div>}
  </header>
);
export const Acc = ({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) => (
  <details className="acc" open={open}><summary>{title}<Icon name="plus" size={18} /></summary><div className="pb-6 text-ivory/80 [&_p+p]:mt-2 [&_li]:py-0.5">{children}</div></details>
);
/** Marks content the owner still has to confirm. Remove each note once its text is final. */
export const OwnerNote = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 bg-gold/15 px-4 py-3 text-sm text-[#e3cda2]"><strong className="font-semibold">Before launch:</strong> {children}</p>
);
export const Empty = ({ title, children, action }: { title: string; children: ReactNode; action: ReactNode }) => (
  <div className="py-16 md:py-24"><h2 className="display text-[clamp(1.6rem,4vw,3rem)]">{title}</h2><p className="mt-3 max-w-[46ch] text-ivory/70">{children}</p><div className="mt-7 flex flex-wrap gap-3">{action}</div></div>
);
