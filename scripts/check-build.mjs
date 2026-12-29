import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';

const override = loadEnv('production', process.cwd(), 'SITE_URL').SITE_URL?.trim();
const origin = new URL(override || 'https://jmniroshanai.netlify.app').origin;
// Detect replacement characters and UTF-8 punctuation misread as Windows-1252 or Latin-1.
const brokenText = /\uFFFD|\u00C2\u00B7|\u00E2(?:\u20AC|\u0080)[\u201D\u2122\u0094\u0099]/u;
const routes = ['/', '/projects/govcare/', '/projects/jmsaveit/', '/projects/nurseflow/', '/projects/tenuli/', '/projects/portfolio/', '/projects/insuredrive/', '/projects/fihst/'];
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const refs = new Set();

for (const route of [...routes, '/thank-you/', '/404.html']) {
  const html = await readFile('dist' + route + (route.endsWith('/') ? 'index.html' : ''), 'utf8');
  pages.set(route, html);
  const indexable = routes.includes(route);
  const canonical = origin + route;
  const single = pattern => {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, `Expected one ${pattern} on ${route}`);
    return matches[0][1];
  };
  const meta = key => single(new RegExp(`<meta (?:property|name)="${key}" content="([^"]+)"`, 'g'));

  assert(html.includes('id="main-content"'), `No rendered main content: ${route}`);
  assert(!html.includes('src="/src/'), `Source reference in production: ${route}`);
  assert(html.includes('charset="UTF-8"'), `Missing UTF-8 declaration: ${route}`);
  assert(!brokenText.test(html), `Damaged UTF-8 text: ${route}`);
  const heading = single(/<h1\b[^>]*>(.*?)<\/h1>/g);
  let previous = 0;
  for (const [, level] of html.matchAll(/<h([1-6])\b/g)) {
    assert(Number(level) <= previous + 1, `Skipped heading level on ${route}`);
    previous = Number(level);
  }
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) assert(image.includes(' alt="'), `Missing alt: ${route}`);
  for (const [, ref] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    refs.add(ref.startsWith('#') ? route + ref : ref);
  }

  const title = single(/<title>([^<]+)<\/title>/g);
  const description = meta('description');
  assert(!titles.has(title) && !descriptions.has(description), `Duplicate title or description: ${route}`);
  titles.add(title);
  descriptions.add(description);
  if (route !== '/404.html') {
    assert.equal(single(/<link rel="canonical" href="([^"]+)"/g), canonical);
    assert.equal(meta('og:url'), canonical);
  }
  if (!indexable) {
    assert.equal(meta('robots'), 'noindex');
    assert(!html.includes('application/ld+json'));
    continue;
  }
  assert(!html.includes('noindex'), `Public route blocked: ${route}`);
  for (const prefix of ['og', 'twitter']) {
    assert.equal(meta(prefix + ':title'), title);
    assert.equal(meta(prefix + ':description'), description);
    assert.equal(meta(prefix + ':image'), meta('og:image'));
    assert.equal(meta(prefix + ':image:alt'), meta('og:image:alt'));
  }
  const image = new URL(meta('og:image'));
  assert.equal(image.origin, origin);
  refs.add(image.pathname);
  const schema = single(/<script type="application\/ld\+json"[^>]*>([^]*?)<\/script>/g);
  assert(!schema.includes('<'), 'Unsafe JSON-LD');
  const data = JSON.parse(schema);
  assert(data && typeof data === 'object' && !Array.isArray(data), `Expected a JSON-LD object after one parse: ${route}`);
  assert.equal(data['@context'], 'https://schema.org');
  const graph = data['@graph'];
  assert(Array.isArray(graph), `Missing JSON-LD graph: ${route}`);
  assert.equal(graph.length, route === '/' ? 3 : 2);
  assert.equal(new Set(graph.map(node => node['@id'])).size, graph.length, `Duplicate JSON-LD IDs: ${route}`);
  const person = graph.find(node => node['@type'] === 'Person');
  assert(person, `Missing Person: ${route}`);
  assert.equal(person['@id'], origin + '/#person');
  assert.equal(person.name, 'JM Niroshan');
  assert.equal(person.jobTitle, 'Software Engineer | Full-Stack Web & Mobile Developer');
  assert.equal(person.url, origin + '/');
  assert.equal(person.mainEntityOfPage['@id'], person.url);
  assert.equal(person.email, 'mailto:jmniroshan99@gmail.com');
  assert.equal(person.address.addressCountry, 'LK');
  assert(person.description.includes('Sri Lanka'));
  assert.deepEqual(person.sameAs, ['https://github.com/jmniroshan99', 'https://linkedin.com/in/jm-niroshan', 'https://jmniroshanai.netlify.app']);
  assert.equal(person.image, origin + '/images/jm-niroshan-portrait.png');
  if (route === '/') {
    assert.equal(title, 'JM Niroshan | Software Engineer in Sri Lanka');
    assert(heading.includes(person.name) && heading.includes(person.jobTitle.replace('&', '&amp;')));
    assert.equal(image.href, person.image);
    const page = graph.find(node => node['@type'] === 'ProfilePage');
    const site = graph.find(node => node['@type'] === 'WebSite');
    assert(page && site, 'Expected both ProfilePage and WebSite on the homepage');
    assert.equal(site['@id'], canonical + '#website');
    assert.equal(site.url, canonical);
    assert.equal(site.author['@id'], person['@id']);
    assert.equal(page.isPartOf['@id'], site['@id']);
    assert.equal(page.name, title);
    assert.equal(page.url, canonical);
    assert.equal(page.mainEntity['@id'], person['@id']);
    assert.equal(page['@id'], canonical);
  } else {
    assert(pages.get('/').includes(`href="${route}"`), `Missing homepage link to ${route}`);
    const project = graph.find(node => ['SoftwareSourceCode', 'CreativeWork'].includes(node['@type']));
    assert(project, `Missing project structured data: ${route}`);
    assert.equal(project['@id'], canonical + '#project');
    assert.equal(project['@type'], project.codeRepository ? 'SoftwareSourceCode' : 'CreativeWork');
    assert.equal(project.url, canonical);
    assert.equal(project.creator['@id'], person['@id']);
    assert.equal(project.image, image.href);
    assert(title.includes(project.name));
  }
}

for (const ref of refs) {
  const [target, fragment] = ref.split('#');
  if (fragment) assert(pages.get(target)?.includes(`id="${fragment}"`), `Missing anchor: ${ref}`);
  if (target.startsWith('/projects/')) assert(pages.has(target), `Noncanonical project link: ${ref}`);
  const file = resolve('dist', '.' + target);
  const info = await stat(file).catch(() => null);
  assert(info, `Missing local target: ${ref}`);
  if (info.isDirectory()) await stat(resolve(file, 'index.html'));
}
for (const name of ['JM_Niroshan_AI_Full_Stack_Developer_CV.pdf', 'JM_Niroshan_Full_Stack_CV.pdf', 'JM_Niroshan_Digital_Health_CV.pdf', 'JM_Niroshan_Software_Developer_CV.pdf']) {
  const bytes = await readFile(`dist/cv/${name}`);
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-', `Invalid CV: ${name}`);
}
assert((await stat('dist/social-preview.png')).size > 1000);
assert((await stat('dist/fonts/manrope-latin-wght-normal.woff2')).size > 1000);
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(urls.sort(), routes.map(route => origin + route).sort());
assert.equal((await readFile('dist/robots.txt', 'utf8')).trim(), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml`);
console.log(`Build verified: ${pages.size} rendered pages, ${urls.length} canonical sitemap URLs, ${refs.size} local links/assets and anchors, four PDFs, structured data, social metadata and robots directives.`);
