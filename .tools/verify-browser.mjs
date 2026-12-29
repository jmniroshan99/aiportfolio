import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { chromium } from 'file:///C:/Users/JM PC/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const browser = await chromium.launch({headless: true, executablePath: 'C:/Users/JM PC/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe'});
const axe = await readFile('.tools/accessibility/node_modules/axe-core/axe.min.js', 'utf8');
const results = [];
const errors = [];
const caseAudits = [];
const failed = [];
const base = 'http://localhost:4173';
await mkdir('tmp/browser', {recursive: true});
async function settleImages(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    await Promise.all(Array.from(document.images).map(img => img.decode().catch(()=>{})));
    await document.fonts.ready;
  });
}
async function overflow(page) {
  return page.evaluate(() => ({width: innerWidth, scroll: document.documentElement.scrollWidth, offenders: [...document.querySelectorAll('main *')].filter(el=>el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1).filter(el=>getComputedStyle(el).position!=='absolute').slice(0,8).map(el=>el.tagName+'.'+el.className)}));
}
try {
  for (const width of [375, 768, 1440]) {
    for (const theme of ['dark', 'light']) {
      const context = await browser.newContext({viewport: {width, height: 950}, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: 'reduce'});
      const page = await context.newPage();
      page.on('pageerror', e=> errors.push(`${width}/${theme}: ${e.message}`));
      page.on('console', msg=> { if(msg.type()==='error') errors.push(`${width}/${theme}: ${msg.text()}`); });
      page.on('response', res=> { if(res.status()>=400 && res.url().startsWith(base)) failed.push({url:res.url(),status:res.status()}); });
      await page.goto(base,{waitUntil:'networkidle'});
      await settleImages(page);
      assert.equal(await page.locator('h1').count(),1);
      assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
      assert.equal(await page.locator('.project-card').count(),7);
      const layout = await overflow(page);
      assert(layout.scroll<=width, `Overflow ${JSON.stringify(layout)}`);
      const clipped = await page.locator('.project-card').evaluateAll(cards=>cards.filter(card=>card.querySelector('.project-body').getBoundingClientRect().bottom > card.getBoundingClientRect().bottom + 1).map(card=>card.querySelector('h3').innerText));
      assert.deepEqual(clipped, [], 'Project card content is clipped');
      const broken = await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete || !i.naturalWidth).map(i=>i.src));
      assert.deepEqual(broken,[]);
      await page.addScriptTag({content:axe});
      const audit = await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,8)})));
      results.push({width,theme,layout,audit});
      console.log(JSON.stringify({width,theme,audit}));
      await writeFile('tmp/browser/results.json', JSON.stringify({results,errors,failed},null,2));
      await page.screenshot({path:`tmp/browser/home-${width}-${theme}.png`,fullPage:true});
      for(const section of ['learning','research','journey']) {
        await page.locator('#'+section).scrollIntoViewIfNeeded();
        await page.screenshot({path:`tmp/browser/${section}-${width}-${theme}.png`});
      }
      // Combined search/category filtering and empty state.
      await page.getByRole('button',{name:'Full Stack',exact:true}).click();
      assert.equal(await page.locator('.project-card').count(),5);
      await page.getByRole('searchbox',{name:'Search projects',exact:true}).fill('Spring Boot');
      assert.equal(await page.locator('.project-card').count(),1);
      assert.match(await page.locator('.project-card h3').innerText(),/GovCare/);
      await page.getByRole('searchbox',{name:'Search projects',exact:true}).fill('does-not-exist');
      assert.equal(await page.locator('.project-card').count(),0);
      await page.getByRole('button',{name:'Show all projects',exact:true}).click();
      assert.equal(await page.locator('.project-card').count(),7);
      await page.getByRole('button',{name:'Mobile Applications',exact:true}).click();
      assert.equal(await page.locator('.project-card').count(),2);
      await page.getByRole('button',{name:'AI & Healthcare',exact:true}).click();
      assert.equal(await page.locator('.project-card').count(),2);
      assert.equal(await page.getByRole('link',{name:'Read NurseFlow case study'}).count(),1);
      await page.getByRole('button',{name:'Desktop Applications',exact:true}).click();
      assert.deepEqual(await page.locator('.project-card h3').allTextContents(),['JMSaveIt']);
      assert.equal(await page.getByRole('link',{name:'Read JMSaveIt case study'}).getAttribute('href'),'/projects/jmsaveit/');
      await page.getByRole('searchbox',{name:'Search projects',exact:true}).fill('FFmpeg');
      assert.equal(await page.locator('.project-card').count(),1);
      // Interactive research and expandable skill applications.
      await page.locator('.research-stage').nth(2).click();
      assert.match(await page.locator('#research-detail').innerText(),/CKD decision-support/);
      assert.equal(await page.locator('.research-stage').nth(2).getAttribute('aria-pressed'),'true');
      await page.locator('.skill-details summary').first().click();
      assert.equal(await page.locator('.skill-details').first().getAttribute('open'),'');
      // Native form validation, whitespace rejection, honest email handoff, draft invalidation.
      const form=page.locator('.contact-form');
      assert.equal(await form.evaluate(f=>f.checkValidity()),false);
      await form.getByLabel('Your name',{exact:true}).fill('Recruiter Test');
      await form.getByLabel('Email address',{exact:true}).fill('recruiter@example.com');
      await form.getByLabel('Your message',{exact:true}).fill('          ');
      await form.getByRole('button',{name:'Prepare email draft',exact:true}).click();
      assert.equal(await page.locator('.email-draft').count(),0);
      await form.getByLabel('Your message',{exact:true}).fill('I would like to discuss an internship opportunity.');
      await form.getByRole('button',{name:'Prepare email draft',exact:true}).click();
      assert.equal(await page.locator('.email-draft').count(),1);
      assert.match(await page.locator('.email-draft a').getAttribute('href'),/^mailto:jmniroshan99@gmail.com/);
      await form.getByLabel('Your message',{exact:true}).fill('Updated inquiry about a full-stack internship.');
      assert.equal(await page.locator('.email-draft').count(),0);
      // Theme override persists across reloads.
      await page.getByRole('button',{name:`Switch to ${theme==='dark'?'light':'dark'} theme`,exact:true}).click();
      const other=theme==='dark'?'light':'dark';
      await page.reload({waitUntil:'networkidle'});
      assert.equal(await page.locator('html').getAttribute('data-theme'),other);
      // Responsive navigation, Escape, hash navigation and back-to-top.
      if(width<1001) {
        await page.getByRole('button',{name:'Open menu',exact:true}).click();
        assert.equal(await page.getByRole('button',{name:'Close menu',exact:true}).getAttribute('aria-expanded'),'true');
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('button',{name:'Open menu',exact:true}).getAttribute('aria-expanded'),'false');
        await page.getByRole('button',{name:'Open menu',exact:true}).click();
      }
      await page.getByRole('navigation',{name:'Main navigation',exact:true}).getByRole('link',{name:'Learning',exact:true}).click();
      await page.waitForURL('**/#learning');
      assert.equal(await page.locator('.course-card').count(),2);
      await page.getByRole('button',{name:'Back to top',exact:true}).click();
      assert.equal(await page.evaluate(()=>Math.round(scrollY)),0);
      // Download control produces the supplied PDF.
      const downloadEvent=page.waitForEvent('download');
      await page.getByRole('link',{name:'Download CV',exact:true}).click();
      const download=await downloadEvent;
      assert.equal(download.suggestedFilename(),'JM_Niroshan_AI_Full_Stack_Developer_CV.pdf');
      const bytes=await readFile(await download.path());assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
      for (const id of ['govcare','jmsaveit','nurseflow','tenuli','insuredrive','fihst','portfolio']) {
        const res=await page.goto(`${base}/projects/${id}/`,{waitUntil:'networkidle'});
        assert.equal(res.status(),200);
        assert.equal(await page.locator('h1').count(),1);
        assert((await page.title()).includes('Case Study'));
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),`https://jmniroshanai.netlify.app/projects/${id}/`);
        const routeLayout=await overflow(page);
        assert(routeLayout.scroll<=width,`Case overflow ${id} ${JSON.stringify(routeLayout)}`);
        if(width===1440) {
          await page.addScriptTag({content:axe});
          const violations = await page.evaluate(async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
          caseAudits.push({id,theme,violations});
        }
        if(id==='tenuli') { await settleImages(page); await page.screenshot({path:`tmp/browser/tenuli-${width}-${theme}.png`,fullPage:true}); }
      }
      await context.close();
    }
  }
  const context=await browser.newContext();const page=await context.newPage();
  const res=await page.goto(base+'/missing-test-route',{waitUntil:'networkidle'});assert.equal(res.status(),404);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex');
  await page.getByRole('link',{name:'Back to home',exact:false}).click();
  await page.waitForFunction(()=>!document.querySelector('meta[name=robots]')); 
  assert.equal(await page.locator('meta[name=robots]').count(),0);
  const missingProject=await page.goto(base+'/projects/missing-project',{waitUntil:'networkidle'});assert.equal(missingProject.status(),404);
  assert.match(await page.locator('h1').innerText(),/This page took/);
  await context.close();
  assert.deepEqual(errors,[],'Browser console/runtime errors');
  assert.deepEqual(failed,[],'Broken local requests');
  await writeFile('tmp/browser/results.json',JSON.stringify({results,caseAudits,errors,failed},null,2));
  assert(caseAudits.every(a=>a.violations.length===0),'Case-study accessibility violations');
  console.log(JSON.stringify({caseAudits,checks:'Passed all functional checks',viewports:results.map(r=>({width:r.width,theme:r.theme,accessibilityViolations:r.audit})),errors,failed},null,2));
} finally { await browser.close(); }
