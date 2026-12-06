import { chromium } from 'file:///C:/Users/JM PC/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const browser = await chromium.launch({headless: true, executablePath: 'C:/Users/JM PC/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'});
const page = await browser.newPage({viewport: {width: 1440, height: 950}, deviceScaleFactor: 1, colorScheme: 'dark', reducedMotion: 'reduce'});
await page.goto('http://localhost:4173', {waitUntil: 'networkidle'});
await page.screenshot({path: 'public/images/portfolio-preview.png'});
await browser.close();
