import { readFile, writeFile } from 'node:fs/promises';
import { paths, render } from '../dist-ssr/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
const urls = [];
for (const path of paths) {
  const { url, head, body } = render(path);
  const html = template
    .replace(/<!-- page-head -->[\s\S]*?<!-- end-page-head -->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!html.includes(`rel="canonical" href="${url}"`) || !html.includes('<h1')) {
    throw new Error(`Incomplete HTML for ${path}`);
  }
  await writeFile(`dist${path === '/' ? '/index' : path}.html`, html);
  urls.push(`  <url><loc>${url}</loc></url>`);
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
