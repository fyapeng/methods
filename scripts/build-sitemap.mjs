import { readFile, readdir, writeFile } from 'node:fs/promises';

const domain = 'https://' + (await readFile('CNAME', 'utf8')).trim();
const registry = await readFile('src/articles.ts', 'utf8');
const slugs = new Set(Array.from(registry.matchAll(/"slug":\s*"([^"]+)"/g), (match) => match[1]));
const sources = new Set(await readdir('src/content'));
const routes = ['/', ...process.argv.slice(2)];
for (const slug of slugs) {
  if (!sources.has(slug + '.md')) throw Error('Missing article: ' + slug);
  routes.push('/article/' + encodeURIComponent(slug));
}
if (!slugs.size) throw Error('No published articles found');
const entries = routes.map((path) => '  <url><loc>' + domain + path + '</loc></url>');
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n');
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n');
