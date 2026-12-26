import { LOGO_PATH } from "@/content/logo";

export const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 3300 1564" className={className} fill="currentColor" role="img" aria-label="JYN"><path d={LOGO_PATH} fillRule="evenodd" /></svg>
);
const paths = {
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21",
  heart: "M12 20.5 4.2 12.6a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.8.8.8-.8a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z",
  bag: "M4.5 8h15l1 13h-17ZM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
  plus: "M12 4v16M4 12h16",
  minus: "M4 12h16",
  arrow: "M4 12h16M14 6l6 6-6 6",
  back: "M20 12H4M10 6l-6 6 6 6",
  up: "M12 20V4M6 10l6-6 6 6",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c.6-4 3.8-6 8-6s7.400 2 8 6",
  chevron: "M6 9l6 6 6-6",
  check: "M4 12.500 9.500 18 20 6.500",
  filter: "M3 7h18M6 12h12M10 17h4",
};
export type IconName = keyof typeof paths;
export const Icon = ({ name, size = 20, fill = false, className }: { name: IconName; size?: number; fill?: boolean; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" aria-hidden className={className}><path d={paths[name]} /></svg>
);
