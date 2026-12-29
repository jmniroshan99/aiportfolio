import { build } from 'vite';
import { PNG } from 'pngjs';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const temp = resolve('.prerender');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function renderHead({ title, canonical, meta, structuredData }) {
  const tags = [`<title>${escape(title)}</title>`];
  for (const [key, content] of Object.entries(meta)) {
    if (content === null) continue;
    const attr = key.startsWith('og:') ? 'property' : 'name';
    tags.push(`<meta ${attr}="${key}" content="${escape(content)}" />`);
  }
  if (canonical) tags.push(`<link rel="canonical" href="${escape(canonical)}" />`);
  if (structuredData) tags.push(`<script type="application/ld+json" id="page-structured-data">${structuredData}</script>`);
  return tags.join('\n    ');
}

async function exportPortrait({ src, x, y, width, height }) {
  const source = PNG.sync.read(await readFile('public/images/jm-niroshan-profile.png'));
  const photo = new PNG({ width, height });
  PNG.bitblt(source, photo, x, y, width, height, 0, 0);
  await writeFile(join('dist', src), PNG.sync.write(photo));
}

try {
  await build({ logLevel: 'error', build: { ssr: 'src/entry-server.tsx', outDir: temp, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } } } });
  const { render, routes, siteOrigin, portrait } = await import(pathToFileURL(join(temp, 'entry-server.mjs')).href);
  const template = await readFile('dist/index.html', 'utf8');
  await exportPortrait(portrait);
  const urls = [];
  for (const route of routes) {
    const result = render(route);
    const html = template.replace(/<title>.*?<\/title>/, () => renderHead(result))
      .replace('<div id="root"></div>', () => `<div id="root">${result.html}</div>`);
    if (result.indexable) urls.push(`<url><loc>${escape(result.canonical)}</loc></url>`);
    if (route === '/404') {
      await writeFile('dist/404.html', html);
    } else {
      const directory = join('dist', route);
      await mkdir(directory, { recursive: true });
      await writeFile(join(directory, 'index.html'), html);
    }
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
  console.log(`Prerendered ${routes.length} routes with page-specific metadata. Sitemap contains ${urls.length} URLs.`);
} finally { await rm(temp, { recursive: true, force: true }); }
