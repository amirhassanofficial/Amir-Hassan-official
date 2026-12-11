# Amir Hassan: Personal Brand Website

A static site with no npm dependencies. Plain HTML/CSS/JS is generated into `dist/`, so it runs on any host (Apache/cPanel, Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Requirements
- Node.js 18+
- Python 3 with Pillow (`pip install pillow`). This generates the portrait WebP files, the Open Graph cards and the icons.

## Commands
```bash
npm run build    # generate dist/ (also creates images)
npm run check    # QA: meta lengths, one H1, JSON-LD validity, broken links/anchors, sitemap
npm run serve    # preview at http://localhost:8080
```
Deploy the **contents of `dist/`** to the web root.

## Before launch: edit `src/config.mjs`
| Setting | Why |
|---|---|
| `domain` | Used for canonical URLs, sitemap, OG tags and schema. Currently `https://amirhassan.com`; confirm it. |
| `formEndpoint` or `email` | The contact form posts JSON to `formEndpoint` (e.g. Formspree). Without one, it opens an email to `email`. |
| `social.*` | Filled URLs appear in the footer and contact page and in Person schema `sameAs`. Empty ones are omitted. |
| `ventureSites.*` | Official venture websites, if they exist. |
| `gaMeasurementId`, `googleSiteVerification` | Google Analytics 4 and Search Console. Nothing is injected while these are empty. |

**Portrait:** save a real photo as `src/portrait/portrait-source.jpg` (portrait orientation; it is cropped to 4:5) and rebuild. Responsive 480/800/1200px WebP files are generated automatically as `amir-hassan-pakistani-entrepreneur-*.webp`. Until then, a branded monogram is used.

## Where things live
- `src/pages.mjs`: all pages (copy, H1–H3 and meta from the SEO Content Pack)
- `src/posts-a.mjs`, `src/posts-b.mjs`: the 10 blog articles (title, meta, date, body)
- `src/data.mjs`: ventures, timeline, principles, FAQ
- `src/lib/layout.mjs`: head/meta, nav, footer, JSON-LD builders, shared components
- `src/lib/art.mjs`: vector artwork (mountains, venture illustrations, blog covers)
- `src/assets/css/site.css`: design system (tokens at the top)
- `src/assets/js/site.js`: menu, scroll reveals, timeline, copy/share, contact form

## SEO included
Unique titles and descriptions; canonical tags; Open Graph/Twitter cards with a 1200×630 image per page; one H1 per page; a JSON-LD `@graph` on every page (Person, WebSite, WebPage, Organization ×3, BreadcrumbList), plus ProfilePage + FAQPage on /about/, BlogPosting on articles, and Blog/ItemList on index pages; `sitemap.xml`, `robots.txt`, `404.html`, and `.htaccess` (HTTPS, caching, compression).

Note: Google currently shows FAQ rich results only for a limited set of sites. The FAQPage markup is valid and harmless, but it may not produce a rich result.

## Adding a blog post
Add an object to `src/posts-b.mjs` (copy an existing one), then add its OG card entry automatically by rebuilding. Use `<h2>` for sections; the table of contents is generated from them.
