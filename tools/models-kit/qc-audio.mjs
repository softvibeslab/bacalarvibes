import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file:///Users/rogergv/Documents/SoftvibesLab/BacalarVibes/dashboard/index.html");
await page.waitForTimeout(1000);
await page.locator(".scene").first().click();
const dur = await page.evaluate(() => new Promise((res) => {
  const a = document.getElementById("d-audio");
  a.addEventListener("loadedmetadata", () => res(a.duration), { once: true });
  a.addEventListener("error", () => res("error"), { once: true });
  a.load();
  setTimeout(() => res("timeout"), 8000);
}));
console.log("duración c-vista.mp3:", dur, "s");
await browser.close();
