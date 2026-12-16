import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROUTES = ['/'];

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');
const sitemapPath = path.join(distDir, 'sitemap.xml');
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;

const { render } = await import(ssrEntryUrl);
const template = fs.readFileSync(indexHtmlPath, 'utf-8');

if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

for (const route of ROUTES) {
  const appHtml = render(route);
  const renderedHtml = template.replace('<!--app-html-->', appHtml);
  const cleanRoute = route.replace(/^\/+|\/+$/g, '');
  const outPath = cleanRoute
    ? path.join(distDir, cleanRoute, 'index.html')
    : indexHtmlPath;

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, renderedHtml, 'utf-8');
}

if (fs.existsSync(sitemapPath)) {
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf-8');
  const updatedSitemap = sitemapXml.replace(
    /<lastmod>[^<]+<\/lastmod>/g,
    `<lastmod>${today}</lastmod>`
  );
  fs.writeFileSync(sitemapPath, updatedSitemap, 'utf-8');
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `Prerendered ${ROUTES.length} route(s) (${ROUTES.join(', ')}) and refreshed dist/sitemap.xml`
);
