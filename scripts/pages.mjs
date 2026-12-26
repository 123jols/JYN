// Builds the GitHub Pages copy into .next-pages. Add --serve to preview it on port 3102.
import { execSync } from "node:child_process";
import { createServer } from "node:http";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import sharp from "sharp";
const out = ".next-pages", site = "https://123jols.github.io/JYN";
if (!process.argv.includes("--serve")) {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, PAGES: "1", NEXT_PUBLIC_SITE_URL: site } });
  const files = readdirSync("public", { recursive: true }).map(String).filter((f) => /\.(webp|png|jpg)$/.test(f) && !f.endsWith("og.jpg"));
  await Promise.all(files.map(async (f) => { for (const w of [320, 640, 1080, 1600, 2400]) {
    const to = join(out, "_img", String(w), f); mkdirSync(dirname(to), { recursive: true });
    const im = sharp(join("public", f)), big = ((await im.metadata()).width ?? 0) <= w;
    if (big) writeFileSync(to, readFileSync(join("public", f))); else await im.resize(w).toFile(to);
  } }));
  // On Windows, Next writes preload files as __next.shop/__PAGE__.txt but asks for __next.shop.__PAGE__.txt.
  for (const f of readdirSync(out, { recursive: true }).map((x) => String(x).replaceAll("\\", "/"))) {
    const m = f.match(/^(.*?)(__next\..+\/.+\.txt)$/); if (m) copyFileSync(join(out, f), join(out, m[1] + m[2].replaceAll("/", ".")));
  }
  writeFileSync(join(out, ".nojekyll"), "");
  console.log("Built", out, "with", files.length, "images");
} else {
  const type = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".txt": "text/plain", ".xml": "text/xml", ".woff2": "font/woff2" };
  createServer((q, r) => { // Same rules as GitHub Pages: folder index, then 404.html
    const p = decodeURIComponent(new URL(q.url, "http://x").pathname); let f = p.startsWith("/JYN") ? join(out, p.slice(4)) : "";
    if (f && existsSync(f) && statSync(f).isDirectory()) { if (!p.endsWith("/")) { r.writeHead(301, { Location: `${p}/${new URL(q.url, "http://x").search}` }); return r.end(); } f = join(f, "index.html"); }
    const ok = f && existsSync(f); if (!ok) f = join(out, "404.html"); r.writeHead(ok ? 200 : 404, { "Content-Type": type[extname(f)] ?? "application/octet-stream" }); r.end(readFileSync(f));
  }).listen(3102, () => console.log("http://localhost:3102/JYN/"));
}
