import { chromium } from '@playwright/test';
import { services, projects } from '../src/data/content.js';
import fs from 'node:fs';
fs.mkdirSync('.qa', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const routes = ['/', '/about', '/services', ...services.map(s => '/services/' + s.slug), '/portfolio', ...projects.map(p => '/portfolio/' + p.slug), '/technologies', '/careers', '/contact', '/privacy', '/terms', '/missing'];
const problems = [], errors = [];
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.on('pageerror', error => errors.push(error.message));
  const widths = [320, 375, 412, 600, 768, 820, 1024, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 600 ? 812 : 1024 });
    for (const route of routes) {
      await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('h1');
      const result = await page.evaluate(() => {
        const result = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) result.push('Document has horizontal overflow');
        const selectors = 'h1,h2,h3,p,input,select,textarea,.button,.service-card,.bento,.tech-token,.contact-form,.founder-portrait,.desktop-nav,.nav-actions,.faq-list,.career-empty';
        for (const el of document.querySelectorAll(selectors)) {
          if (el.closest('.project-art,.tech-composition,.intro-visual,.text-marquee,.intro-loader')) continue;
          const r = el.getBoundingClientRect();
          if (r.width && (r.left < -1 || r.right > innerWidth + 1)) result.push(`${el.tagName}.${el.className}: ${(el.textContent || '').trim().slice(0, 60)}`);
        }
        return [...new Set(result)].slice(0, 8);
      });
      if (result.length) problems.push({ width, route, issues: result });
      if (route === '/' && width <= 1024) {
        const controls = await page.locator('.hero .button').evaluateAll(elements => elements.map(el => ({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,font:parseFloat(getComputedStyle(el).fontSize),container:el.closest('.hero-copy').getBoundingClientRect().width})));
        if (controls.some(c=>c.width >= c.container - 1 || c.height > 44 || c.font > 12)) problems.push({width,route,issues:['Hero buttons are not compact']});
        if (await page.locator('.client-experience-card').count() !== 3) problems.push({width,route,issues:['Collaboration highlights missing']});
      }
    }
    console.log(`Checked ${routes.length} routes at ${width}px`);
  }
  // The menu must remain scrollable on short screens and release the page on resize.
  for (const [width, height] of [[320, 568], [820, 1180], [1024, 768], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Open navigation' }).click();
    const menu = page.getByRole('dialog', { name: 'Navigation' });
    await menu.waitFor({ state: 'visible' });
    await menu.getByRole('link', { name: 'Contact' }).click();
    await page.waitForURL('**/contact');
    await menu.waitFor({ state: 'hidden' });
    if (await page.evaluate(() => document.body.style.overflow === 'hidden'))
      problems.push({ width, height, issues: ['Page stayed locked after menu navigation'] });
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await page.setViewportSize({ width: 1280, height: 900 });
    await menu.waitFor({ state: 'hidden' });
    if (await page.evaluate(() => document.body.style.overflow === 'hidden'))
      problems.push({ width, height, issues: ['Page stayed locked after desktop resize'] });
  }
  for (const [width, height, route, name] of [[375, 812, '/', 'responsive-phone-home'], [820, 1180, '/', 'responsive-tablet-home'], [375, 812, '/contact', 'responsive-phone-contact'], [820, 1180, '/about', 'responsive-tablet-about']]) {
    await page.setViewportSize({ width, height });
    await page.goto('http://127.0.0.1:5173' + route, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('h1');
    await page.screenshot({ path: '.qa/' + name + '.png', fullPage: true });
  }
  fs.writeFileSync('.qa/responsive-audit.json', JSON.stringify({ routes: routes.length, widths: widths.length, problems, errors }, null, 2));
  if (problems.length || errors.length) throw new Error(JSON.stringify({ problems, errors }));
  console.log(`PASS: all routes at ${widths.length} phone/tablet/desktop widths, compact hero buttons, collaboration highlights, short-screen menu navigation, Escape, and desktop resize.`);
} finally { await browser.close(); }
