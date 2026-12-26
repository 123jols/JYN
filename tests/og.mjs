// Rebuilds public/og.jpg from the live hero.
import { chromium } from "playwright";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.addInitScript(() => sessionStorage.setItem("jynIntro", "1")); await p.goto("http://localhost:3100/"); await p.waitForTimeout(1500);
await p.addStyleTag({ content: "header,[data-l=word],[data-l=title] a,[data-l=title] p{display:none!important}.scene{height:820px!important;min-height:0!important}[data-l=title]{top:44px!important}[data-l=tees]{top:235px!important}" }); await p.evaluate(() => { const i = new Image(); i.src = "/brand/jyn-ivory.png"; i.style.cssText = "position:absolute;left:36px;top:30px;width:92px;z-index:99"; document.body.append(i); }); await p.waitForTimeout(900);
await p.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 86 }); await b.close();
