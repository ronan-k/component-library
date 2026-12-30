// Opens check.html in a real browser and fails if it reports anything.
// Then clicks every style on the home page: each one must change what is on screen.
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8000/check.html');
await page.waitForFunction(() => window.result, null, { timeout: 90000 });
const result = await page.evaluate(() => window.result);

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://127.0.0.1:8000/');
const look = () => page.evaluate(() => { const o = document.querySelector('.open'); return `${getComputedStyle(o).backgroundColor} ${getComputedStyle(o.querySelector('h1')).fontFamily}`; });
const looks = new Set(), swatches = page.locator('.wear [data-wear]');
const count = await swatches.count();
for (let i = 0; i < count; i++) { await swatches.nth(i).click(); await page.waitForTimeout(400); looks.add(await look()); }
await browser.close();
console.log(result);
console.log(`${count} style buttons, ${looks.size} different openings`);
if (!count || looks.size !== count) process.exit(1);
if (!result.endsWith('pasted code matches the preview')) process.exit(1);
