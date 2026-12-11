import config from '../config.mjs';
import { icons, socialMeta } from './icons.mjs';
import { logoMark, ventureArt } from './art.mjs';
import { ventures } from '../data.mjs';

export const D = config.domain.replace(/\/$/, '');
export const abs = (p) => (p.startsWith('http') ? p : D + p);
export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const ASSET_V = Date.now().toString(36); // cache-busting for CSS/JS

export const socials = () =>
  Object.entries(config.social).filter(([, url]) => url).map(([key, url]) => ({ key, url, label: socialMeta[key] }));

// ─── Portrait (responsive WebP; replace the source photo and rebuild) ───
export const PORTRAIT = {
  base: '/images/amir-hassan-pakistani-entrepreneur',
  widths: [480, 800, 1200],
  w: 800,
  h: 1000,
};
export const portrait = ({ alt, eager = false, sizes = '(max-width: 900px) 80vw, 440px', cls = '' }) =>
  `<img class="${cls}" src="${PORTRAIT.base}-800.webp" srcset="${PORTRAIT.widths
    .map((w) => `${PORTRAIT.base}-${w}.webp ${w}w`)
    .join(', ')}" sizes="${sizes}" width="${PORTRAIT.w}" height="${PORTRAIT.h}" alt="${esc(alt)}" ${
    eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'
  }>`;

// ─── Navigation ───
const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/journey/', label: 'Journey' },
  { href: '/ventures/', label: 'Ventures', children: ventures.map((v) => ({ href: v.path, label: v.name, sub: v.sector })) },
  { href: '/blog/', label: 'Blog' },
  { href: '/media/', label: 'Media' },
];

const isActive = (href, path) => (href === '/' ? path === '/' : path.startsWith(href));

const header = (path) => `
<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="Amir Hassan, home">${logoMark()}<span class="brand-text">Amir Hassan<small>Entrepreneur · Gilgit-Baltistan</small></span></a>
    <nav class="primary-nav" id="primary-nav" aria-label="Primary">
      <ul class="nav-list">
        ${NAV.map((item) =>
          item.children
            ? `<li class="has-sub">
            <a href="${item.href}"${isActive(item.href, path) ? ' aria-current="page"' : ''}>${item.label}<span class="chev">${icons.chevronDown}</span></a>
            <ul class="sub-menu">
              ${item.children
                .map((c) => `<li><a href="${c.href}"${path === c.href ? ' aria-current="page"' : ''}><strong>${c.label}</strong><span>${c.sub}</span></a></li>`)
                .join('')}
            </ul>
          </li>`
            : `<li><a href="${item.href}"${isActive(item.href, path) ? ' aria-current="page"' : ''}>${item.label}</a></li>`
        ).join('')}
      </ul>
      <a class="btn btn-primary btn-sm nav-cta" href="/contact/"${path === '/contact/' ? ' aria-current="page"' : ''}>Contact</a>
    </nav>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-nav-toggle>
      <span class="sr-only">Open menu</span><span class="nav-toggle-open">${icons.menu}</span><span class="nav-toggle-close">${icons.close}</span>
    </button>
  </div>
</header>`;

const socialLinks = (cls = 'social-links') => {
  const list = socials();
  if (!list.length) return '';
  return `<ul class="${cls}">${list
    .map((s) => `<li><a href="${esc(s.url)}" rel="me noopener" target="_blank" aria-label="Amir Hassan on ${s.label}">${icons[s.key]}</a></li>`)
    .join('')}</ul>`;
};

const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-statement">
      <p class="footer-tagline">${config.tagline.split('. ').map((t, i, a) => `<span>${t}${i < a.length - 1 ? '.' : ''}</span>`).join(' ')}</p>
    </div>
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="Amir Hassan, home">${logoMark()}<span class="brand-text">Amir Hassan<small>Entrepreneur · Gilgit-Baltistan</small></span></a>
        <p>${esc(config.positioning)}</p>
        ${socialLinks()}
      </div>
      <nav aria-label="Footer: site">
        <h2 class="footer-h">Navigate</h2>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about/">About Amir Hassan</a></li>
          <li><a href="/journey/">Entrepreneurial Journey</a></li>
          <li><a href="/blog/">Blog &amp; Insights</a></li>
          <li><a href="/media/">Press &amp; Media</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </nav>
      <nav aria-label="Footer: ventures">
        <h2 class="footer-h">Ventures</h2>
        <ul>
          <li><a href="/ventures/">All ventures</a></li>
          <li><a href="/ventures/frizendo/">Frizendo: software development</a></li>
          <li><a href="/ventures/mehakaura/">Mehakaura: perfume brand</a></li>
          <li><a href="/ventures/amir-construction-group/">Amir Construction Group</a></li>
        </ul>
      </nav>
      <div>
        <h2 class="footer-h">Gilgit-Baltistan</h2>
        <p class="footer-note">${icons.pin} Based in Gilgit-Baltistan, Pakistan. Building from the north of Pakistan for wider markets.</p>
        <a class="link-arrow" href="/gilgit-baltistan-entrepreneur/">Entrepreneurship in Gilgit-Baltistan ${icons.arrow}</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© <span data-year>${new Date().getFullYear()}</span> Amir Hassan. All rights reserved.</p>
      <p><a href="/sitemap.xml">Sitemap</a></p>
    </div>
  </div>
</footer>`;

// ─── Structured data ───
export const orgId = (key) => `${D}${ventures.find((v) => v.key === key).path}#organization`;

export const personNode = () => {
  const sameAs = socials().map((s) => s.url);
  return {
    '@type': 'Person',
    '@id': `${D}/#person`,
    name: 'Amir Hassan',
    url: `${D}/`,
    image: { '@type': 'ImageObject', url: abs(`${PORTRAIT.base}-1200.webp`), width: 1200, height: 1500 },
    jobTitle: 'Founder and CEO',
    description: config.positioning,
    nationality: { '@type': 'Country', name: 'Pakistan' },
    homeLocation: {
      '@type': 'Place',
      name: 'Gilgit-Baltistan, Pakistan',
      address: { '@type': 'PostalAddress', addressRegion: 'Gilgit-Baltistan', addressCountry: 'PK' },
    },
    worksFor: ventures.map((v) => ({ '@id': orgId(v.key) })),
    knowsAbout: ['Entrepreneurship', 'Digital Marketing', 'Software Development', 'Business Management', 'Brand Development'],
    ...(sameAs.length ? { sameAs } : {}),
  };
};

export const orgNodes = (full = {}) =>
  ventures.map((v) =>
    full[v.key]
      ? full[v.key]
      : { '@type': 'Organization', '@id': orgId(v.key), name: v.name, url: config.ventureSites[v.key] || abs(v.path) }
  );

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': `${D}/#website`,
  url: `${D}/`,
  name: 'Amir Hassan',
  description: 'Official website of Amir Hassan, Pakistani entrepreneur from Gilgit-Baltistan.',
  publisher: { '@id': `${D}/#person` },
  inLanguage: 'en',
});

export const breadcrumbNode = (url, crumbs) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqNode = (url, items) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

// ─── Shared components ───
export const breadcrumbs = (crumbs) =>
  crumbs.length > 1
    ? `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${crumbs
        .map((c, i) =>
          i === crumbs.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.path}">${esc(c.name)}</a></li>`
        )
        .join('')}</ol></nav>`
    : '';

export const pageHero = ({ crumbs, eyebrow, h1, lead, aside = '', cls = '' }) => `
<section class="page-hero ${cls}">
  <div class="page-hero-glow" aria-hidden="true"></div>
  <div class="container page-hero-inner${aside ? ' has-aside' : ''}">
    <div class="page-hero-copy">
      ${breadcrumbs(crumbs)}
      ${eyebrow ? `<p class="eyebrow reveal">${eyebrow}</p>` : ''}
      <h1 class="reveal">${h1}</h1>
      ${lead ? `<p class="lead reveal">${lead}</p>` : ''}
    </div>
    ${aside ? `<div class="page-hero-aside reveal">${aside}</div>` : ''}
  </div>
</section>`;

export const sectionHead = ({ eyebrow, title, intro = '', tag = 'h2', center = false }) => `
<div class="section-head${center ? ' center' : ''}">
  ${eyebrow ? `<p class="eyebrow reveal">${eyebrow}</p>` : ''}
  <${tag} class="section-title reveal">${title}</${tag}>
  ${intro ? `<p class="section-intro reveal">${intro}</p>` : ''}
</div>`;

export const ventureCard = (v, { headingTag = 'h3', text } = {}) => `
<article class="venture-card accent-${v.accent} reveal">
  <a class="venture-card-link" href="${v.path}" aria-label="${esc(v.cta)}"></a>
  <div class="venture-visual">${ventureArt[v.key]()}</div>
  <div class="venture-body">
    <p class="venture-meta"><span>${v.role}</span><span>${v.sector}</span></p>
    <${headingTag} class="venture-name">${v.name}</${headingTag}>
    <p>${text || v.short}</p>
    <span class="link-arrow">${v.cta} ${icons.arrow}</span>
  </div>
</article>`;

export const fmtDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const blogCard = (p, { headingTag = 'h3', featured = false } = {}) => `
<article class="blog-card${featured ? ' featured' : ''} reveal">
  <a class="blog-card-media" href="${p.path}" tabindex="-1" aria-hidden="true">
    <img src="/images/blog/${p.slug}.svg" alt="" width="1600" height="900" loading="lazy" decoding="async">
  </a>
  <div class="blog-card-body">
    <p class="blog-meta"><span class="tag">${p.category}</span><time datetime="${p.date}">${fmtDate(p.date)}</time><span>${p.readMins} min read</span></p>
    <${headingTag} class="blog-card-title"><a href="${p.path}">${p.title}</a></${headingTag}>
    <p>${p.excerpt}</p>
    <a class="link-arrow" href="${p.path}" aria-label="Read more: ${esc(p.title)}">Read more ${icons.arrow}</a>
  </div>
</article>`;

export const ctaBand = ({
  title = 'Work with me or <em>collaborate</em>',
  text = 'Open to business partnerships, collaborations, media features and speaking invitations.',
  button = 'Contact Amir Hassan',
  href = '/contact/',
  secondary = '',
} = {}) => `
<section class="cta-band">
  <div class="container">
    <div class="cta-inner reveal">
      <div class="cta-glow" aria-hidden="true"></div>
      <h2>${title}</h2>
      <p>${text}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${href}">${button} ${icons.arrow}</a>
        ${secondary}
      </div>
    </div>
  </div>
</section>`;

// ─── Document ───
export const layout = (page) => {
  const url = abs(page.path);
  const ogImage = abs(page.ogImage || '/images/og/default.jpg');
  const crumbs = page.crumbs || [{ name: 'Home', path: '/' }];
  const webPage = {
    '@type': page.pageType || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${D}/#website` },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
    ...(crumbs.length > 1 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(page.about ? { about: { '@id': `${D}/#person` } } : {}),
    ...(page.mainEntity ? { mainEntity: page.mainEntity } : {}),
  };
  const graph = [
    webPage,
    websiteNode(),
    personNode(),
    ...orgNodes(page.orgFull || {}),
    ...(crumbs.length > 1 ? [breadcrumbNode(url, crumbs)] : []),
    ...(page.schema || []),
  ];
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  const ga = config.gaMeasurementId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(config.gaMeasurementId)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(config.gaMeasurementId)}');</script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="author" content="Amir Hassan">
<meta name="theme-color" content="#080D1A">
<meta name="color-scheme" content="dark">
<script>document.documentElement.classList.add('js')</script>
${config.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(config.googleSiteVerification)}">` : ''}
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="Amir Hassan">
<meta property="og:locale" content="${config.locale}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(page.ogAlt || page.title)}">
${page.article ? `<meta property="article:published_time" content="${page.article.published}">
<meta property="article:modified_time" content="${page.article.modified}">
<meta property="article:author" content="${D}/about/">
<meta property="article:section" content="${esc(page.article.section)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${esc(page.ogAlt || page.title)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap">
${page.preload || ''}
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_V}">
<script type="application/ld+json">${jsonld}</script>
${ga}
</head>
<body class="${page.bodyClass || ''}">
<a class="skip-link" href="#main">Skip to content</a>
${header(page.path)}
<main id="main">
${page.body}
</main>
${footer()}
<script src="/assets/js/site.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
};
