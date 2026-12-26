// node tests/shot.mjs <path> <name> [width] [height] [scrollY,scrollY...|full]
import { chromium } from "playwright";
const [, , path, name, w = "1440", h = "900", scroll = "0"] = process.argv;
const b = await chromium.launch(); const mobile = +w < 800;
const p = await b.newPage({ viewport: { width: +w, height: +h }, isMobile: mobile, hasTouch: mobile });
const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 400))); p.on("pageerror", (e) => errs.push(String(e).slice(0, 400)));
await p.addInitScript(() => sessionStorage.setItem("jynIntro", "1"));
await p.goto((process.env.BASE || "http://localhost:3100") + "/" + path, { waitUntil: "load" }); await p.waitForTimeout(2300);
if (scroll === "full") { const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += +h * 0.7) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(160); } await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(900); await p.screenshot({ path: `tests/shots/${name}.jpg`, type: "jpeg", quality: 70, fullPage: true }); }
else for (const y of scroll.split(",")) { await p.evaluate((y) => scrollTo(0, y), +y); await p.waitForTimeout(1200); await p.screenshot({ path: `tests/shots/${name}${scroll.includes(",") ? "-" + y : ""}.jpg`, type: "jpeg", quality: 80 }); }
console.log("overflow", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), errs);
await b.close();
