import {chromium} from '@playwright/test';
import {projects} from '../src/data/content.js';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[];
try {
 const page=await browser.newPage({reducedMotion:'reduce'});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:5173/portfolio',{waitUntil:'domcontentloaded'});
 await page.waitForSelector('.project-card');
 if(await page.locator('.project-card').count()!==projects.length)throw new Error('Project count mismatch');
 for(const category of new Set(projects.map(p=>p.category))){
  await page.getByRole('button',{name:category}).click();
  await page.waitForFunction(count=>document.querySelectorAll('.project-card').length===count,projects.filter(p=>p.category===category).length);
  if(await page.locator('.project-card').count()!==projects.filter(p=>p.category===category).length)throw new Error('Filter: '+category);
 }
 for(const width of [320,393,820,1440]){
  await page.setViewportSize({width,height:900});
  for(const path of ['/portfolio',...projects.filter(p=>p.image).map(p=>'/portfolio/'+p.slug)]){
   await page.goto('http://127.0.0.1:5173'+path,{waitUntil:'domcontentloaded'});
   await page.waitForSelector('h1');
   const issue=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,outside:[...document.querySelectorAll('h1,h2,h3,p,.case-facts,.case-feature,.solution-range-card,.case-design-board')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left < -1||r.right>innerWidth+1)}).map(e=>e.className)}));
   if(issue.overflow||issue.outside.length)throw new Error(JSON.stringify({width,path,issue}));
   for(const image of await page.locator('.project-art-image img,.case-design-board img').all()){
    await image.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
    await image.evaluate(el=>el.decode());
   }
  }
  console.log(`PASS portfolio and all detail pages at ${width}px`);
 }
 for(const [path,name,width] of [['/portfolio','portfolio-professional',1440],['/portfolio/voyago-travel','voyago-detail',1440],['/portfolio/fitlife-fitness','fitlife-mobile-detail',393]]){
  await page.setViewportSize({width,height:1000});
  await page.goto('http://127.0.0.1:5173'+path,{waitUntil:'domcontentloaded'});await page.waitForSelector('h1');
  await page.screenshot({path:'.qa/'+name+'.png',fullPage:true});
 }
 if(errors.length)throw new Error(errors.join('\n'));
 console.log('PASS all category filters, preview assets, responsive case studies; no browser errors.');
}finally{await browser.close();}
