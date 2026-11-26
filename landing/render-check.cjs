// Render check + screenshot capture for the Cineon landing.
// System google-chrome via Playwright channel. Run: node render-check.cjs
const { chromium } = require("playwright");
const fs = require("fs");

(async () => {
  const results = { overflow: [], h1: 0, noAlt: [] };
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage();

  async function checkAt(url, width, label) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url, { waitUntil: "networkidle" });
    const d = await page.evaluate(() => {
      const h = document.documentElement;
      const over = h.scrollWidth > h.clientWidth + 1;
      const h1 = document.querySelectorAll("h1").length;
      const noAlt = document.querySelectorAll("img[alt=''], img:not([alt])").length;
      return { over, h1, noAlt };
    });
    if (d.over) results.overflow.push(label + "@" + width + "px");
    results.h1 += d.h1;
    if (d.noAlt) results.noAlt.push(label + ": " + d.noAlt);
    fs.mkdirSync("shots", { recursive: true });
    await page.screenshot({ path: "shots/" + label + "-" + width + ".png", fullPage: true });
    console.log("shot " + label + " @" + width + "px -> shots/" + label + "-" + width + ".png");
  }

  await checkAt("file:///root/replica/landing/index.html", 1280, "landing");
  await checkAt("file:///root/replica/landing/index.html", 360, "landing");
  await browser.close();

  console.log("\n--- render summary ---");
  console.log("horizontal overflow:", results.overflow.length ? results.overflow : "none");
  console.log("h1 count:", results.h1, "(should be 1)");
  console.log("images without alt:", results.noAlt.length ? results.noAlt : "none");
})();
