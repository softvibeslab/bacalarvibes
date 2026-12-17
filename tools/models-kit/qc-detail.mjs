import { chromium } from "playwright";

const url = process.argv[2] || "file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/index.html";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

// clic en la primera tarjeta de comunidad
await page.locator(".scene").first().click();
await page.waitForTimeout(1800);
const visible = await page.locator("#detail.show").count();
const thumbs = await page.locator("#d-thumbs img").count();
const title = await page.locator("#d-title").textContent();
const audioSrc = await page.locator("#d-audio").getAttribute("src");
await page.screenshot({ path: "/tmp/qc-detail-1.png" });

// clic en segundo thumbnail
if (thumbs > 1) {
  await page.locator("#d-thumbs img").nth(1).click();
  await page.waitForTimeout(600);
}
await page.screenshot({ path: "/tmp/qc-detail-2.png" });

// tarjeta del CAV (torre)
await page.locator('.scene[data-id="torre"]').click();
await page.waitForTimeout(1800);
const titleTorre = await page.locator("#d-title").textContent();
const thumbsTorre = await page.locator("#d-thumbs img").count();
await page.screenshot({ path: "/tmp/qc-detail-3.png" });

// marina (sin sitio)
await page.locator('.scene[data-id="marina"]').click();
await page.waitForTimeout(1500);
await page.screenshot({ path: "/tmp/qc-detail-4.png" });

// cerrar
await page.locator("#d-close").click();
await page.waitForTimeout(400);
const closed = await page.locator("#detail.show").count();

console.log(JSON.stringify({ visible, thumbs, title, audioSrc, titleTorre, thumbsTorre, closedAfterX: closed === 0, errors }, null, 2));
await browser.close();
