// src/ → v2/*.html. Paleidimas: npm run build
import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { page } from '../src/layout.mjs';
import { pages } from '../src/pages.mjs';
import { company } from '../src/company.mjs';

const h = createHash('sha1');
for (const f of ['v2/css/site.css', 'v2/js/main.js', 'v2/js/faults.js']) h.update(readFileSync(f, 'utf8').replace(/\r\n/g, '\n'));
const v = h.digest('hex').slice(0, 8);
for (const p of pages) writeFileSync(`v2/${p.file}`, page({ ...p, v }));
const locs = pages.filter(p => !p.noindex).map(p => `  <url><loc>${company.siteUrl}${p.file === 'index.html' ? '' : p.file}</loc></url>`);
writeFileSync('v2/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs.join('\n')}\n</urlset>\n`);
console.log(`${pages.length} puslapiai → v2/ (v=${v})`);
