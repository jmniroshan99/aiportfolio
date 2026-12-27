import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const routes = ['', 'projects/govcare/', 'projects/jmsaveit/', 'projects/nurseflow/', 'projects/tenuli/', 'projects/portfolio/', 'projects/insuredrive/', 'projects/fihst/', 'thank-you/'];
const pages = new Map();
for (const route of routes) {
  const html = await readFile(resolve('dist', route, 'index.html'), 'utf8');
  assert(html.includes('id="main-content"'), `No rendered main content: ${route}`);
  assert.equal((html.match(/<h1(?:>| )/g) || []).length, 1, `Expected one h1: ${route}`);
  assert(!html.includes('src="/src/'), `Source reference in production: ${route}`);
  assert(html.includes('rel="canonical"'), `Missing canonical: ${route}`);
  const schema = html.match(/<script type="application\/ld\+json" id="page-structured-data">([^]*?)<\/script>/)?.[1];
  assert(schema, `Missing structured data: ${route}`);
  assert.equal(JSON.parse(schema)['@context'], 'https://schema.org');
  pages.set('/' + route.replace(/\/$/, ''), html);
}
const refs = new Set([...Array.from(pages.values()).join('\n').matchAll(/(?:href|src)="(\/[^"?]*)/g)].map(match => match[1]));
for (const ref of refs) {
  const [target, fragment] = ref.split('#');
  if (fragment) {
    const normalized = target.replace(/\/$/, '') || '/';
    const html = pages.get(normalized);
    assert(html?.includes(`id="${fragment}"`), `Missing anchor: ${ref}`);
  }
  if (target === '' || target === '/') continue;
  let file = resolve('dist', '.' + target);
  const info = await stat(file).catch(() => null);
  assert(info, `Missing local target: ${ref}`);
  if (info.isDirectory()) { file = resolve(file, 'index.html'); await stat(file); }
}
for (const name of ['JM_Niroshan_AI_Full_Stack_Developer_CV.pdf', 'JM_Niroshan_Full_Stack_CV.pdf', 'JM_Niroshan_Digital_Health_CV.pdf', 'JM_Niroshan_Software_Developer_CV.pdf']) {
  const bytes = await readFile(`dist/cv/${name}`);
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-', `Invalid CV: ${name}`);
}
assert((await stat('dist/social-preview.png')).size > 1000);
assert((await stat('dist/fonts/manrope-latin-wght-normal.woff2')).size > 1000);
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
for (const route of routes.filter(route => route !== 'thank-you/')) {
  assert(sitemap.includes('/' + route + '</loc>'), 'Missing sitemap entry for /' + route);
}
assert.equal((sitemap.match(/<url>/g) || []).length, routes.length - 1, 'Unexpected sitemap size');
assert((await readFile('dist/robots.txt', 'utf8')).includes('/sitemap.xml'));
assert((await readFile('dist/404.html', 'utf8')).includes('content="noindex"'));
console.log(`Build verified: ${routes.length} rendered routes, ${refs.size} local links/assets and anchors, four PDFs, structured data, sitemap, robots and 404.`);
