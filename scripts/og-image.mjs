// Ảnh chia sẻ (Open Graph, 1200×630) cho từng ngôn ngữ: logo + dòng tính năng + màn Tổng quan của app đúng ngôn ngữ.
// Chạy: node scripts/og-image.mjs  →  public/images/og-image-v3-<cs|en|de>.png (tiếng Việt giữ og-image-v3.png).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright"); // Playwright cài sẵn trên máy (không có trong package.json)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TAGLINE = {
  cs: "Kalendář · Online rezervace · Pokladna · Mzdy · Přehledy",
  en: "Calendar · Online booking · Checkout · Payroll · Reports",
  de: "Terminkalender · Online-Buchung · Kasse · Lohn · Berichte",
};
const svg = readFileSync(path.join(root, "public/salongo-logo.svg"), "utf8").replace(/^<\?xml[^>]*>\s*/, "").replace(/fill="#800020"/, 'fill="#fff"');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [lc, tag] of Object.entries(TAGLINE)) {
  const shot = readFileSync(path.join(root, `public/media/${lc}/overview-desktop.webp`)).toString("base64");
  await page.setContent(`<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#800020;font-family:"Be Vietnam Pro",sans-serif;color:#fff;position:relative}
.logo{position:absolute;left:78px;top:66px;display:flex;align-items:center;gap:26px}
.logo svg{width:52px;height:52px}
.logo b{font-size:56px;font-weight:700;letter-spacing:-1.5px}
.tag{position:absolute;left:72px;top:148px;font-size:30px;font-weight:500;letter-spacing:-.3px}
.win{position:absolute;left:72px;top:222px;width:1056px;height:470px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.bar{height:30px;background:#f6f3f2;border-bottom:1px solid #eee;display:flex;gap:8px;align-items:center;padding-left:14px}
.bar i{width:10px;height:10px;border-radius:50%;background:#d6d3d1}
.win img{display:block;width:1056px}
</style></head><body>
<div class="logo">${svg}<b>SalonGo</b></div>
<div class="tag">${tag}</div>
<div class="win"><div class="bar"><i></i><i></i><i></i></div><img src="data:image/webp;base64,${shot}"></div>
</body></html>`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, `public/images/og-image-v3-${lc}.png`) });
  console.log("ok", lc);
}
await browser.close();
