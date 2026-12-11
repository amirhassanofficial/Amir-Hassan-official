// Static site build: node build.mjs  →  ./dist
// No dependencies. Requires Python 3 + Pillow for raster images (portrait, OG cards, favicons).
import { rmSync, readdirSync, mkdirSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

import config from './src/config.mjs';
import { layout, abs, esc, D, pageHero, breadcrumbs, blogCard, ctaBand, fmtDate, PORTRAIT } from './src/lib/layout.mjs';
import { icons } from './src/lib/icons.mjs';
import { blogCover } from './src/lib/art.mjs';
import { buildPages, notFoundPage } from './src/pages.mjs';
import postsA from './src/posts-a.mjs';
import postsB from './src/posts-b.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');
const today = new Date().toISOString().slice(0, 10);

const write = (rel, content) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};
const pageFile = (path) => (path.endsWith('.html') ? path.slice(1) : join(path.slice(1), 'index.html'));
const slugify = (s) => s.toLowerCase().replace(/&[a-z]+;/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ─── Prepare posts ───
const posts = [...postsA, ...postsB].map((p, i) => {
  const toc = [];
  const body = p.body.replace(/<h2>(.*?)<\/h2>/g, (_, text) => {
    const id = slugify(text);
    toc.push({ id, text });
    return `<h2 id="${id}">${text}</h2>`;
  });
  const words = p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return { ...p, index: i, body, toc, words, readMins: Math.max(1, Math.round(words / 200)), path: `/blog/${p.slug}/` };
});
const byDate = [...posts].sort((a, b) => b.date.localeCompare(a.date) || b.index - a.index);

const related = (post) => {
  const others = posts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category || p.theme === post.theme);
  const rest = others.filter((p) => !same.includes(p)).sort((a, b) => Math.abs(a.index - post.index) - Math.abs(b.index - post.index));
  return [...same, ...rest].slice(0, 3);
};

const articlePage = (p) => {
  const url = abs(p.path);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: p.title, path: p.path }];
  const enc = encodeURIComponent;
  const share = `
    <div class="share">
      <h2>Share</h2>
      <ul>
        <li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${icons.linkedin}</a></li>
        <li><a href="https://twitter.com/intent/tweet?url=${enc(url)}&amp;text=${enc(p.title)}" target="_blank" rel="noopener" aria-label="Share on X">${icons.x}</a></li>
        <li><a href="https://www.facebook.com/sharer/sharer.php?u=${enc(url)}" target="_blank" rel="noopener" aria-label="Share on Facebook">${icons.facebook}</a></li>
        <li><a href="https://wa.me/?text=${enc(p.title + ' ' + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${icons.whatsapp}</a></li>
        <li><button type="button" data-copy="url" data-status="share-status-${p.slug}" aria-label="Copy link">${icons.link}</button></li>
      </ul>
      <p class="share-status" id="share-status-${p.slug}" role="status"></p>
    </div>`;
  return {
    path: p.path,
    title: p.metaTitle,
    description: p.description,
    ogImage: `/images/og/blog-${p.slug}.jpg`,
    ogType: 'article',
    ogAlt: p.title,
    crumbs,
    article: { published: p.date, modified: p.modified || p.date, section: p.category },
    schema: [{
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: p.title,
      description: p.description,
      image: [abs(`/images/og/blog-${p.slug}.jpg`)],
      datePublished: p.date,
      dateModified: p.modified || p.date,
      author: { '@id': `${D}/#person` },
      publisher: { '@id': `${D}/#person` },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      isPartOf: { '@type': 'Blog', '@id': `${abs('/blog/')}#blog`, name: 'Amir Hassan: Blog & Insights', url: abs('/blog/') },
      articleSection: p.category,
      keywords: p.keyword,
      wordCount: p.words,
      inLanguage: 'en',
    }],
    body: `
<article>
  <header class="article-hero">
    <div class="page-hero-glow" aria-hidden="true"></div>
    <div class="container">
      ${breadcrumbs(crumbs)}
      <p class="reveal"><span class="tag">${p.category}</span></p>
      <h1 class="reveal">${p.title}</h1>
      <div class="article-byline reveal">
        <a class="author-mini" href="/about/">${`<img src="${PORTRAIT.base}-480.webp" width="40" height="40" alt="" loading="lazy" decoding="async">`}Amir Hassan</a>
        <span>${icons.calendar}<time datetime="${p.date}">${fmtDate(p.date)}</time></span>
        <span>${icons.clock}${p.readMins} min read</span>
      </div>
    </div>
  </header>
  <div class="container">
    <figure class="article-cover" style="margin-inline:0">
      <img src="/images/blog/${p.slug}.svg" width="1600" height="900" alt="${esc(p.coverAlt)}" fetchpriority="high" decoding="async">
    </figure>
    <div class="article-layout">
      <div>
        <div class="prose">${p.body}</div>
        <aside class="author-box" aria-label="About the author">
          <img src="${PORTRAIT.base}-480.webp" width="76" height="76" alt="Amir Hassan" loading="lazy" decoding="async">
          <div>
            <p class="author-name">Amir Hassan</p>
            <p class="author-role">Founder and CEO of Frizendo</p>
            <p>Pakistani entrepreneur from Gilgit-Baltistan, founder of Mehakaura and CEO of Amir Construction Group. <a class="text-link" href="/about/">More about Amir</a>.</p>
          </div>
        </aside>
      </div>
      <aside class="article-aside" aria-label="Article tools">
        <nav class="toc" aria-label="In this article">
          <h2>In this article</h2>
          <ol>${p.toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol>
        </nav>
        ${share}
      </aside>
    </div>
  </div>
</article>

<section class="section">
  <div class="container">
    <div class="section-head"><p class="eyebrow">Keep reading</p><h2 class="section-title">Related <em>articles</em></h2></div>
    <div class="blog-grid">${related(p).map((r) => blogCard(r)).join('')}</div>
  </div>
</section>
${ctaBand()}
`,
  };
};

// ─── Build ───
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) rmSync(join(OUT, f), { recursive: true, force: true }); // empty, keep dir (servers may hold it)
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });

const pages = [...buildPages(byDate), ...byDate.map(articlePage)];
for (const page of pages) write(pageFile(page.path), layout(page));
write('404.html', layout(notFoundPage()));

for (const p of posts) write(`images/blog/${p.slug}.svg`, blogCover(p, p.index));

// Favicon (SVG) + manifest
write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#080D1A"/><rect x="1" y="1" width="38" height="38" rx="10" fill="none" stroke="#00D4FF" stroke-width="1.5"/><path d="M10 28 16.2 12h1.6L24 28M12.6 22.4h8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 12v16M31 12v16M25 20h6" fill="none" stroke="#D6A84B" stroke-width="2.4" stroke-linecap="round"/></svg>`);
write('site.webmanifest', JSON.stringify({
  name: 'Amir Hassan: Pakistani Entrepreneur', short_name: 'Amir Hassan', start_url: '/', display: 'standalone',
  background_color: '#080D1A', theme_color: '#080D1A',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// robots + sitemap
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${D}/sitemap.xml\n`);
const priority = (path) => (path === '/' ? '1.0' : path.split('/').length <= 3 ? '0.8' : '0.7');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${p.article ? p.article.modified : today}</lastmod><priority>${priority(p.path)}</priority></url>`).join('\n')}
</urlset>
`);

// Apache hosting (common on Pakistani shared hosting): HTTPS, clean URLs, caching, 404.
write('.htaccess', `# Force HTTPS and a single host
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]

DirectoryIndex index.html
ErrorDocument 404 /404.html
AddType image/svg+xml .svg
AddType application/manifest+json .webmanifest

<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "\\.(webp|avif|jpg|png|svg|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(css|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json text/xml
</IfModule>
`);

// OG card manifest for the image script
const ogCards = [
  ['home', 'Young Pakistani Entrepreneur from Gilgit-Baltistan', 'Amir Hassan'],
  ['about', 'Young Pakistani Entrepreneur and Business Builder', 'About Amir Hassan'],
  ['journey', 'From Grade 7 to Founder and CEO', 'The Entrepreneurial Journey'],
  ['ventures', 'Frizendo · Mehakaura · Amir Construction Group', 'Ventures'],
  ['frizendo', 'Software Development & Digital Services in Pakistan', 'Frizendo'],
  ['mehakaura', 'A Perfume Brand from Pakistan', 'Mehakaura'],
  ['amir-construction-group', 'Construction & Property Business in Pakistan', 'Amir Construction Group'],
  ['gilgit-baltistan', "Entrepreneurship in Gilgit-Baltistan: A Young Founder's Perspective", 'Gilgit-Baltistan'],
  ['blog', 'Business, Freelancing & Entrepreneurship in Pakistan', 'Blog & Insights'],
  ['media', 'Official Bios, Facts & Media Enquiries', 'Press & Media'],
  ['contact', 'Business, Partnerships, Media & Speaking', 'Contact Amir Hassan'],
  ['default', 'Building Businesses. Creating Opportunities.', 'Amir Hassan'],
  ...posts.map((p) => [`blog-${p.slug}`, p.title, p.category]),
].map(([file, title, kicker]) => ({ file, title, kicker }));
const manifestPath = join(ROOT, '.build-og.json');
writeFileSync(manifestPath, JSON.stringify(ogCards));

const py = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [join(ROOT, 'scripts/make-images.py'), manifestPath, OUT, join(ROOT, 'src/portrait')], { stdio: 'inherit', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
if (py.status !== 0) console.warn('⚠  Image generation failed — install Python 3 + Pillow (pip install pillow) and rebuild.');

// Config warnings
const warn = [];
if (/amirhassan\.com$/.test(D)) warn.push(`domain is set to ${D} — confirm the final domain in src/config.mjs`);
if (!config.formEndpoint && !config.email) warn.push('no formEndpoint or email in src/config.mjs — the contact form cannot deliver messages yet');
if (!Object.values(config.social).some(Boolean)) warn.push('no social profile URLs in src/config.mjs — Person schema sameAs and social icons are omitted');
if (!existsSync(join(ROOT, 'src/portrait/portrait-source.jpg')) && !existsSync(join(ROOT, 'src/portrait/portrait-source.png'))) warn.push('no real portrait yet — add src/portrait/portrait-source.jpg (a monogram placeholder is used)');

console.log(`✓ Built ${pages.length + 1} pages, ${posts.length} articles → dist/`);
warn.forEach((w) => console.log(`  ⚠  ${w}`));
