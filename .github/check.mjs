// Opens check.html in a real browser and fails if it reports anything.
import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8000/check.html');
await page.waitForFunction(() => window.result, null, { timeout: 90000 });
const result = await page.evaluate(() => window.result);
await browser.close();
console.log(result);
if (!result.endsWith('pasted code matches the preview')) process.exit(1);
