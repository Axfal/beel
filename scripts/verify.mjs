import { chromium } from '@playwright/test';
import fs from 'node:fs';
import {projects} from '../src/data/content.js';
fs.mkdirSync('.qa',{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const assert=(condition,message)=>{if(!condition)throw new Error(message)};
await page.goto('http://127.0.0.1:5173/');await page.waitForSelector('h1');await page.waitForTimeout(300);
assert(await page.locator('h1').innerText().then(t=>t.includes("what's next")),'Hero missing');
await page.screenshot({path:'.qa/home-desktop.png',fullPage:true});
const before=await page.locator('html').getAttribute('data-theme');await page.getByRole('button',{name:/Switch to/}).click();
assert(await page.locator('html').getAttribute('data-theme')!==before,'Theme did not toggle');
await page.reload();assert(await page.locator('html').getAttribute('data-theme')!==before,'Theme did not persist');
await page.screenshot({path:'.qa/home-alternate-theme.png',fullPage:true});
for(const path of ['/about','/services','/services/web-development','/services/mobile-development','/services/custom-software','/services/ui-ux-design','/services/e-commerce','/services/business-automation','/technologies','/careers','/privacy','/terms','/missing','/portfolio/missing','/services/missing']){await page.goto('http://127.0.0.1:5173'+path);await page.waitForSelector('h1');assert(await page.locator('h1').count()===1,`Heading missing at ${path}`)}
await page.goto('http://127.0.0.1:5173/portfolio');await page.getByRole('button',{name:'Mobile Apps',exact:true}).click();await page.waitForTimeout(350);assert(await page.locator('.project-card').count()===projects.filter(p=>p.category==='Mobile Apps').length,'Portfolio filter failed');await page.locator('.project-card').last().click();await page.waitForURL('**/portfolio/dine-ordering');await page.waitForSelector('h1');
await page.route('https://formsubmit.co/ajax/**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:'true',message:'Submitted'})}));await page.goto('http://127.0.0.1:5173/contact');await page.getByRole('button',{name:'Send Message'}).click();assert(await page.locator('.field-error').count()===5,'Required fields not validated');
await page.locator('#name').fill('Alex Morgan');await page.locator('#email').fill('alex@example.com');await page.locator('#service').selectOption('Web Development');await page.getByLabel('Not sure yet',{exact:true}).check();await page.locator('#description').fill('We would like to create a thoughtful and accessible website for our new business.');await page.getByRole('button',{name:'Send Message'}).click();await page.getByText('Your inquiry has been submitted.').waitFor();assert(await page.locator('.field-error').count()===0,'Valid form rejected');
await page.getByRole('button',{name:/What services does/}).click();assert(await page.getByRole('button',{name:/What services does/}).getAttribute('aria-expanded')==='false','FAQ failed');
await page.setViewportSize({width:375,height:812});await page.goto('http://127.0.0.1:5173/');await page.waitForSelector('h1');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Mobile horizontal overflow');await page.screenshot({path:'.qa/home-mobile.png',fullPage:true});await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});assert(await page.getByRole('button',{name:'Open navigation'}).evaluate(el=>el===document.activeElement),'Menu focus not restored');
await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('dialog').getByRole('link',{name:/Contact/}).click();await page.waitForURL('**/contact');await page.waitForSelector('form');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Contact mobile horizontal overflow');await page.screenshot({path:'.qa/contact-mobile.png',fullPage:true});
await page.setViewportSize({width:320,height:700});for(const path of ['/','/portfolio','/contact','/about']){await page.goto('http://127.0.0.1:5173'+path);await page.waitForSelector('h1');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`320px overflow at ${path}`)}
assert(errors.length===0,`Browser errors: ${errors.join('; ')}`);
console.log('PASS: routes, service details, 404s, filters, theme persistence, FAQ, form validation, mobile menu, focus restoration, and 320/375px layouts.');
await browser.close();

