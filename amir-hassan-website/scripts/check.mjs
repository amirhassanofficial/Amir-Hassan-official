// QA for dist/: meta, headings, JSON-LD, internal links, images, duplicate ids.
// usage: node scripts/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(OUT);

const errors = [], warns = [];
const titles = new Map(), descs = new Map();
const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
const domain = sitemap.match(/<loc>(https?:\/\/[^/<]+)/)[1];

const resolve = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const p = join(OUT, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

for (const file of files) {
  const rel = '/' + file.slice(OUT.length + 1).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const e = (m) => errors.push(`${rel}: ${m}`), w = (m) => warns.push(`${rel}: ${m}`);

  const title = html.match(/<title>(.*?)<\/title>/)?.[1] || '';
  const desc = html.match(/<meta name="description" content="(.*?)">/)?.[1] || '';
  if (!title) e('missing <title>');
  const tlen = title.replace(/&amp;/g, '&').length;
  if (tlen > 60) w(`title ${tlen} chars (>60): ${title}`);
  const dlen = desc.replace(/&amp;/g, '&').length;
  if (dlen < 70 || dlen > 160) w(`description ${dlen} chars`);
  if (titles.has(title)) e(`duplicate title with ${titles.get(title)}`); titles.set(title, rel);
  if (descs.has(desc)) e(`duplicate description with ${descs.get(desc)}`); descs.set(desc, rel);

  const canonical = html.match(/<link rel="canonical" href="(.*?)">/)?.[1];
  const expected = domain + (rel === '/404.html' ? '/404.html' : rel);
  if (canonical !== expected) e(`canonical ${canonical} ≠ ${expected}`);
  for (const tag of ['og:title', 'og:description', 'og:image', 'og:url']) if (!html.includes(`property="${tag}"`)) e(`missing ${tag}`);
  if (!html.includes('name="twitter:card"')) e('missing twitter:card');
  const og = html.match(/property="og:image" content="(.*?)"/)?.[1];
  if (og && !resolve(og.replace(domain, ''))) e(`og:image file missing: ${og}`);

  // headings
  const body = html.replace(/<footer[\s\S]*<\/footer>/, '');
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) e(`${h1s} <h1> elements`);
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) w(`heading jump h${levels[i - 1]} → h${l}`); });

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(m[1]); } catch (err) { e(`invalid JSON-LD: ${err.message}`); continue; }
    if (data['@context'] !== 'https://schema.org') e('JSON-LD @context');
    const nodes = data['@graph'] || [data];
    const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
    const refs = [];
    const scan = (o) => { if (Array.isArray(o)) o.forEach(scan); else if (o && typeof o === 'object') { const k = Object.keys(o); if (k.length === 1 && k[0] === '@id') refs.push(o['@id']); else Object.values(o).forEach(scan); } };
    nodes.forEach((n) => { if (!n['@type']) e(`node without @type ${n['@id']}`); scan(n); });
    refs.forEach((r) => { if (!ids.has(r)) e(`unresolved @id reference ${r}`); });
    if (/\[|PLACEHOLDER|YOUR-DOMAIN|-URL"/.test(JSON.stringify(nodes).replace(/\[\{|\[\"|\],|\]\}|\[\]/g, ''))) w('possible placeholder in JSON-LD');
    if (!nodes.some((n) => n['@type'] === 'Person')) e('no Person node');
    if (rel !== '/' && rel !== '/404.html' && !nodes.some((n) => n['@type'] === 'BreadcrumbList')) e('no BreadcrumbList');
  }

  // links & assets
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!resolve(m[1])) e(`broken internal link ${m[1]}`);
  for (const m of html.matchAll(/srcset="([^"]*)"/g)) m[1].split(',').forEach((s) => { const u = s.trim().split(' ')[0]; if (u.startsWith('/') && !resolve(u)) e(`broken srcset ${u}`); });
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) e(`broken anchor #${m[1]}`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) e(`img without alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) w(`img without dimensions: ${m[0].slice(0, 80)}`);
  }
  const idList = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = idList.filter((x, i) => idList.indexOf(x) !== i);
  if (dup.length) e(`duplicate ids: ${[...new Set(dup)].join(', ')}`);
  if (/\[YOUR|TODO|lorem ipsum/i.test(html)) e('placeholder text found');
}

// sitemap ↔ pages
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(domain, ''));
locs.forEach((l) => { if (!resolve(l)) errors.push(`sitemap: ${l} does not exist`); });
const robots = readFileSync(join(OUT, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${domain}/sitemap.xml`)) errors.push('robots.txt missing sitemap');

console.log(`Checked ${files.length} HTML files, ${locs.length} sitemap URLs.`);
warns.forEach((x) => console.log('  warn  ' + x));
errors.forEach((x) => console.log('  ERROR ' + x));
console.log(errors.length ? `✗ ${errors.length} errors` : '✓ No errors');
process.exit(errors.length ? 1 : 0);
