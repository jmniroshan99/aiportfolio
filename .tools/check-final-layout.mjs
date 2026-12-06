import assert from 'node:assert/strict';
import { chromium } from 'file:///C:/Users/JM PC/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const browser=await chromium.launch({headless:true,executablePath:'C:/Users/JM PC/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'});
for(const width of [320,375,768,1440]) {
 for(const theme of ['dark','light']) {
  const page=await browser.newPage({viewport:{width,height:950},colorScheme:theme,reducedMotion:'reduce'});
  await page.goto('http://localhost:4173',{waitUntil:'networkidle'});
  await page.evaluate(async()=>{ document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))); });
  const clipped=await page.locator('.project-card').evaluateAll(cards=>cards.filter(c=>c.querySelector('.project-body').getBoundingClientRect().bottom>c.getBoundingClientRect().bottom+1).map(c=>c.querySelector('h3').innerText));
  assert.deepEqual(clipped,[]);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(width===375 && theme==='light') {await page.locator('.featured-project').screenshot({path:'tmp/browser/mobile-featured-fixed.png'});await page.screenshot({path:'tmp/browser/home-375-light.png',fullPage:true});}
  console.log(JSON.stringify({width,theme,clipped,overflow:false}));
  await page.close();
 }
}
await browser.close();
