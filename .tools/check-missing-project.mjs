import { chromium } from 'file:///C:/Users/JM PC/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const browser=await chromium.launch({headless:true,executablePath:'C:/Users/JM PC/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'});
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
const r=await page.goto('http://localhost:4173/projects/missing-project',{waitUntil:'networkidle'});console.log(JSON.stringify({status:r.status(),errors}));await browser.close();
