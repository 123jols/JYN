import Image from "next/image";
import Link from "next/link";
export default function NotFound() {
  return <section className="grain relative isolate flex min-h-svh items-center overflow-clip bg-linear-to-b from-[#17505f] to-obsidian"><Image src="/scene/stars.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" /><Image src="/scene/camp.webp" alt="" width={2400} height={800} sizes="100vw" className="absolute bottom-0 left-1/2 -z-10 w-full min-w-[74rem] -translate-x-1/2 max-md:-translate-x-[36%]" />
    <div className="wrap pb-40 text-center"><h1 className="display text-[clamp(2.2rem,8.5vw,7rem)]">Off the map</h1><p className="mt-5 text-lg">Error 404. This page moved, or it never existed.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-solid">Back to camp</Link><Link href="/shop" className="btn btn-line">Shop all</Link></div></div></section>;
}
