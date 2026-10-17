import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const assert = (ok, message) => { if (!ok) throw new Error(message); };
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.intro-section .scroll-reveal');
  await page.locator('.intro-loader').waitFor({ state: 'hidden' });
  await page.waitForTimeout(700);
  await page.evaluate(() => window.__beelLenis?.stop());
  for (const side of ['left', 'right']) {
    const block = page.locator('.intro-section > .scroll-reveal').nth(side === 'left' ? 0 : 1);
    const metrics = await block.evaluate(el => ({ top: el.getBoundingClientRect().top + scrollY, height: el.offsetHeight }));
    const scroll = async y => {
      await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y);
      await page.waitForTimeout(800);
    };
    const state = () => block.evaluate(el => {
      const style = getComputedStyle(el), m = new DOMMatrix(style.transform);
      return { x: m.m41, opacity: Number(style.opacity), rotation: Math.atan2(m.b, m.a) * 180 / Math.PI, side: el.dataset.revealSide };
    });
    await scroll(metrics.top - 900 * .9);
    const entering = await state();
    assert(side === 'left' ? entering.x < -1 : entering.x > 1, side + ' did not enter from its own side: ' + JSON.stringify(entering));
    await scroll(metrics.top - 250);
    const visible = await state();
    assert(visible.opacity > .95 && Math.abs(visible.x) < 2, side + ' is not readable while in view: ' + JSON.stringify(visible));
    await scroll(metrics.top + metrics.height + 100);
    const exited = await state();
    assert(exited.opacity < .05 && (side === 'left' ? exited.x < -20 : exited.x > 20), side + ' did not exit correctly: ' + JSON.stringify(exited));
    assert(side === 'left' ? exited.rotation < 0 : exited.rotation > 0, side + ' exit has no outward turn');
    await scroll(metrics.top - 250);
    const returned = await state();
    assert(returned.opacity > .95 && Math.abs(returned.x) < 2, side + ' did not return when scrolling back: ' + JSON.stringify(returned));
    console.log('PASS:', side, 'entrance, hold, outward exit, and return');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(200);
  assert(await page.locator('.scroll-reveal').evaluateAll(els => els.every(el => getComputedStyle(el).opacity === '1' && getComputedStyle(el).transform === 'none')), 'Reduced motion still hides content');
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.waitForTimeout(400);
  assert(await page.locator('.scroll-reveal').evaluateAll(els => els.every(el => { const m = new DOMMatrix(getComputedStyle(el).transform); return Math.abs(m.m41) < 1 && Math.abs(m.b) < .001; })), 'Mobile has sideways rotation');
  assert(!errors.length, 'Browser errors: ' + errors.join('; '));
  console.log('PASS: reduced-motion visibility, light mobile movement, and no browser errors.');
} finally { await browser.close(); }
