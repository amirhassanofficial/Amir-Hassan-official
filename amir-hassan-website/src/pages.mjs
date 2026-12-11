// Page definitions. Copy, headings and meta come from the SEO Strategy & On-Page Content Pack.
import config from './config.mjs';
import { icons } from './lib/icons.mjs';
import { mountains, ventureArt } from './lib/art.mjs';
import { ventures, timeline, principles, interests, faq } from './data.mjs';
import {
  D, abs, esc, portrait, pageHero, breadcrumbs, sectionHead, ventureCard, blogCard, ctaBand, faqNode, orgId, socials, PORTRAIT,
} from './lib/layout.mjs';

const HOME = { name: 'Home', path: '/' };
const VENTURES = { name: 'Ventures', path: '/ventures/' };

const timelineHtml = (items) => `
<ol class="timeline" data-timeline>
  ${items.map((t) => `
  <li class="tl-item">
    <p class="tl-year" aria-hidden="true">${t.year}</p>
    <div class="tl-card reveal">
      <h3><span class="sr-only">${t.year}: </span>${t.title}</h3>
      <p>${t.text}</p>
    </div>
  </li>`).join('')}
</ol>`;

const principlesHtml = (tag = 'h3') => `
<ol class="principles">
  ${principles.map((p) => `<li class="principle reveal"><${tag}>${p.title}</${tag}><p>${p.text}</p></li>`).join('')}
</ol>`;

const otherVentures = (key) => `
<section class="section section-alt">
  <div class="container">
    ${sectionHead({ eyebrow: 'More from Amir Hassan', title: 'Other <em>ventures</em>' })}
    <div class="related-ventures">
      ${ventures.filter((v) => v.key !== key).map((v) => ventureCard(v)).join('')}
    </div>
  </div>
</section>`;

const orgFull = (key, extra) => {
  const v = ventures.find((x) => x.key === key);
  const site = config.ventureSites[key];
  return {
    [key]: {
      '@type': 'Organization',
      '@id': orgId(key),
      name: v.name,
      url: site || abs(v.path),
      ...(site ? { sameAs: [abs(v.path)] } : {}),
      areaServed: { '@type': 'Country', name: 'Pakistan' },
      ...extra,
    },
  };
};

export function buildPages(posts) {
  const latest = posts.slice(0, 3);
  const pages = [];

  /* ───────────── HOME ───────────── */
  pages.push({
    path: '/',
    title: 'Amir Hassan | Pakistani Entrepreneur, Founder & CEO',
    description:
      'Amir Hassan is a young Pakistani entrepreneur from Gilgit-Baltistan, Founder and CEO of Frizendo and Mehakaura, and CEO of Amir Construction Group.',
    ogImage: '/images/og/home.jpg',
    about: true,
    bodyClass: 'page-home',
    preload: `<link rel="preload" as="image" type="image/webp" imagesrcset="${PORTRAIT.widths.map((w) => `${PORTRAIT.base}-${w}.webp ${w}w`).join(', ')}" imagesizes="(max-width: 960px) 78vw, 440px" fetchpriority="high">`,
    body: `
<section class="hero">
  <div class="hero-glow g1" aria-hidden="true"></div>
  <div class="hero-glow g2" aria-hidden="true"></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow reveal" style="--i:0">Founder · CEO · Gilgit-Baltistan</p>
      <h1 class="reveal" style="--i:1"><span class="h1-name">Amir Hassan</span><span class="sr-only">:</span> <span class="h1-sub">Young Pakistani Entrepreneur from <em>Gilgit-Baltistan</em></span></h1>
      <ul class="hero-roles reveal" style="--i:2" aria-label="Roles">
        <li><strong>Founder &amp; CEO</strong> · Frizendo</li>
        <li><strong>Founder</strong> · Mehakaura</li>
        <li><strong>CEO</strong> · Amir Construction Group</li>
      </ul>
      <p class="hero-intro reveal" style="--i:3">I am a young Pakistani entrepreneur who started in business at Grade 7 and chose to build step by step. Today I lead ventures in software development, perfumes and construction, with one belief: where you start does not decide where you can reach.</p>
      <div class="btn-row reveal" style="--i:4">
        <a class="btn btn-primary" href="/journey/">Explore My Journey ${icons.arrow}</a>
        <a class="btn btn-ghost" href="/ventures/">Explore My Ventures</a>
      </div>
    </div>
    <div class="portrait-frame reveal" style="--i:2">
      ${portrait({ alt: 'Amir Hassan, young Pakistani entrepreneur and Founder and CEO of Frizendo', eager: true, sizes: '(max-width: 960px) 78vw, 440px' })}
      <div class="portrait-badge">${icons.pin}<span>Gilgit-Baltistan<small>Northern Pakistan</small></span></div>
      <div class="portrait-badge b2"><span class="dot" aria-hidden="true"></span><span>Building since 2022<small>3 ventures</small></span></div>
    </div>
  </div>
  ${mountains()}
  <div class="scroll-cue" aria-hidden="true">Scroll<span></span></div>
</section>

<div class="statement" aria-label="${esc(config.tagline)}">
  <div class="marquee" aria-hidden="true">
    ${Array.from({ length: 2 }, () => '<span>Building Businesses.</span><span><em>Creating Opportunities.</em></span><span>Thinking Beyond Limits.</span>').join('')}
  </div>
</div>

<section class="section" id="about">
  <div class="container about-grid">
    <div class="about-copy">
      ${sectionHead({ eyebrow: 'About', title: 'Who Is <em>Amir Hassan?</em>' })}
      <p class="reveal">Amir Hassan is a Pakistani entrepreneur, digital marketing professional and business builder from Gilgit-Baltistan. He began exploring business in 2022, started freelancing with national and international clients, learned through mentorship at Binary Hub, one of Gilgit-Baltistan's major IT companies, and went on to found Frizendo in 2025. In 2026 he began building Mehakaura, his own perfume brand, and he leads Amir Construction Group, the family construction and property business, as CEO.</p>
      <ul class="fact-list reveal">
        <li><b>2022</b><span>Started exploring business</span></li>
        <li><b>3 ventures</b><span>Software, perfume, construction</span></li>
        <li><b>2025</b><span>Founded Frizendo</span></li>
        <li><b>Gilgit-Baltistan</b><span>Home and starting point</span></li>
      </ul>
      <a class="link-arrow reveal" href="/about/">Read more about Amir Hassan ${icons.arrow}</a>
    </div>
    <div class="pillars">
      <div class="pillar reveal"><h3>Vision</h3><p>Keep learning, grow as a business leader and build ventures that create meaningful value, while inspiring young people from Gilgit-Baltistan to believe their starting point does not have to limit their ambitions.</p></div>
      <div class="pillar reveal"><h3>Mission</h3><p>Strengthen my companies, collaborate with talented people and build credible brands, step by step, from the north of Pakistan.</p></div>
      <div class="pillar reveal"><h3>Philosophy</h3><p>A rejected idea is not the end of a journey. It can become the reason to grow stronger.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt" id="ventures">
  <div class="container">
    ${sectionHead({ eyebrow: 'Ventures', title: 'My <em>Ventures</em>', intro: 'Three businesses across software development, perfumes and construction, each built on the same principle: start small, build with discipline and think long term.' })}
    <div class="venture-grid">${ventures.map((v) => ventureCard(v)).join('')}</div>
  </div>
</section>

<section class="section" id="journey">
  <div class="container">
    ${sectionHead({ eyebrow: 'Journey', title: 'My Journey <em>in Brief</em>', center: true })}
    ${timelineHtml(timeline)}
    <p class="timeline-foot reveal"><a class="btn btn-ghost" href="/journey/">Read the full story ${icons.arrow}</a></p>
  </div>
</section>

<section class="section section-alt" id="beliefs">
  <div class="container">
    <div class="split">
      <div class="split-sticky">
        ${sectionHead({ eyebrow: 'Philosophy', title: 'What I <em>Believe</em>', intro: 'Resilience, learning by doing, building with limited resources, studying alongside business, and thinking long term.' })}
        <a class="link-arrow reveal" href="/journey/">Read the full story ${icons.arrow}</a>
      </div>
      <div>
        ${principlesHtml()}
        <p class="belief-quote reveal">A rejected idea is not the end of a journey. It can become the reason to grow stronger.</p>
      </div>
    </div>
  </div>
</section>

<section class="gb-band" id="gilgit-baltistan">
  <div class="container gb-inner">
    <p class="coords reveal"><span>${icons.pin} Gilgit-Baltistan</span><span>Northern Pakistan</span></p>
    <h2 class="reveal">Inspiring the Next Generation from <em>Gilgit-Baltistan</em></h2>
    <p class="lead reveal">I want young people in Gilgit-Baltistan and across Pakistan to know that their starting point does not have to limit their ambitions. Digital skills, mentorship and the internet mean businesses built in the north of Pakistan can serve clients across the country and around the world.</p>
    <a class="btn btn-ghost reveal" href="/gilgit-baltistan-entrepreneur/">Read about entrepreneurship in Gilgit-Baltistan ${icons.arrow}</a>
  </div>
  ${mountains()}
</section>

<section class="section" id="insights">
  <div class="container">
    ${sectionHead({ eyebrow: 'Insights', title: 'Latest from <em>the blog</em>', intro: 'Practical lessons on business ideas, freelancing and entrepreneurship in Pakistan.' })}
    <div class="blog-grid">${latest.map((p) => blogCard(p)).join('')}</div>
    <div class="section-foot"><a class="btn btn-ghost" href="/blog/">View all articles ${icons.arrow}</a></div>
  </div>
</section>

${ctaBand()}
`,
  });

  /* ───────────── ABOUT ───────────── */
  pages.push({
    path: '/about/',
    title: 'About Amir Hassan | Young Entrepreneur from Pakistan',
    description:
      'Learn about Amir Hassan: Gilgit-Baltistan entrepreneur, Founder and CEO of Frizendo, Founder of Mehakaura and CEO of Amir Construction Group.',
    ogImage: '/images/og/about.jpg',
    pageType: 'ProfilePage',
    mainEntity: { '@id': `${D}/#person` },
    about: true,
    crumbs: [HOME, { name: 'About', path: '/about/' }],
    schema: [faqNode(abs('/about/'), faq)],
    body: `
${pageHero({
  crumbs: [HOME, { name: 'About', path: '/about/' }],
  eyebrow: 'About',
  h1: 'About Amir Hassan: Young Pakistani Entrepreneur and <em>Business Builder</em>',
  lead: 'My name is Amir Hassan. I am a Pakistani entrepreneur, digital marketing professional and business-minded founder from Gilgit-Baltistan. I am the Founder and CEO of Frizendo, the founder of the perfume brand Mehakaura, and the CEO of Amir Construction Group, a family construction and property business.',
  aside: `<div class="portrait-frame">${portrait({ alt: 'Amir Hassan, Pakistani entrepreneur from Gilgit-Baltistan', eager: true, sizes: '(max-width: 960px) 80vw, 360px' })}</div>`,
})}

<section class="section">
  <div class="container split">
    <div class="split-sticky">
      <p class="eyebrow reveal">Profile</p>
      <ul class="kv reveal">
        <li><span>Based in</span><b>Gilgit-Baltistan, Pakistan</b></li>
        <li><span>Started</span><b>2022</b></li>
      </ul>
      <ul class="kv reveal">
        <li><span>Roles</span><b>Founder &amp; CEO, Frizendo · Founder, Mehakaura · CEO, Amir Construction Group</b></li>
      </ul>
    </div>
    <div>
      <div class="content-block reveal">
        <h2>My Professional Interests</h2>
        <ul class="tag-cloud">${interests.map((i) => `<li>${i}</li>`).join('')}</ul>
      </div>
      <div class="content-block reveal">
        <h2>Education and Learning</h2>
        <p>I believe education and entrepreneurship should strengthen each other. I am preparing to pursue I.Com in Pakistan to build a stronger foundation in business, finance and management, while continuing to run and grow my ventures.</p>
        <p><a class="text-link" href="/blog/balancing-education-and-entrepreneurship/">Read: Balancing Education and Entrepreneurship</a></p>
      </div>
      <div class="content-block reveal">
        <h2>My Vision</h2>
        <p>I want to keep learning, grow as a business leader and build ventures that create meaningful value. In the years ahead I hope to strengthen my companies, collaborate with talented people and inspire young people, especially those from <a class="text-link" href="/gilgit-baltistan-entrepreneur/">Gilgit-Baltistan</a>, to believe that their starting point does not have to limit their ambitions.</p>
      </div>
      <div class="content-block reveal">
        <h2>My Promise: An Honest Story</h2>
        <p>My personal brand is built on authentic work and a transparent story: the ideas I explored, the setbacks I faced, the skills I developed, the businesses I am building and the lessons I continue to learn. <a class="text-link" href="/journey/">Follow the full entrepreneurial journey</a>.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <blockquote class="quote-block reveal">
      ${icons.quote}
      <p>I want my work, journey, and the value I create to introduce me to the world.</p>
      <cite>Amir Hassan</cite>
    </blockquote>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Ventures', title: 'The businesses I <em>lead</em>' })}
    <div class="venture-grid">${ventures.map((v) => ventureCard(v)).join('')}</div>
  </div>
</section>

<section class="section section-alt" id="faq">
  <div class="container split">
    <div class="split-sticky">
      ${sectionHead({ eyebrow: 'FAQ', title: 'Frequently asked <em>questions</em>' })}
    </div>
    <div class="faq">
      ${faq.map((f, i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary><h3>${f.q}</h3>${icons.chevronDown}</summary><p>${
        f.q.startsWith('How can I contact')
          ? 'Use the form on the <a class="text-link" href="/contact/">Contact page</a> for business, partnership, media or speaking enquiries.'
          : f.a
      }</p></details>`).join('')}
    </div>
  </div>
</section>

${ctaBand()}
`,
  });

  /* ───────────── JOURNEY ───────────── */
  const chapters = [
    { year: '2022', label: 'Grade 7', h: '2022: Where It Started', p: ['I began exploring business in 2022, when I was in Grade 7. I took part in several programmes and presented business ideas, hoping to turn one into an opportunity. My idea was not approved at the national level. I did not let that setback end my ambition. It taught me resilience.', 'Read more: <a class="text-link" href="/blog/what-i-learned-from-having-my-business-idea-rejected/">What I Learned From Having My Business Idea Rejected</a>.'] },
    { year: 'Late 2022', label: 'Freelancing', h: 'Choosing Freelancing as My First Step', p: ['I had many ideas but no investment. Toward the end of 2022 I made a practical decision: start freelancing, earn independently and use what I learned and earned to support my future business goals. I chose digital marketing because it connected naturally with entrepreneurship and would help me market my own businesses. I worked with national and international clients and gained professional skills, client understanding and confidence.', 'Read more: <a class="text-link" href="/blog/how-to-start-freelancing-in-pakistan/">How to Start Freelancing in Pakistan</a>.'] },
    { year: '2023', label: 'Mentorship', h: '2023 Onward: Learning and Mentorship', p: ['In 2023 I joined Binary Hub, a major IT company in Gilgit-Baltistan, as a digital marketing mentee and spent two years developing practical skills. I also received mentorship through a freelancing hub in Pakistan. These experiences taught me consistency, teamwork and the value of sharing skills with others.'] },
    { year: '2025', label: 'Frizendo', h: '2025: Founding Frizendo', p: ['After building experience and income through freelancing, I invested in a business of my own. In 2025 I founded <a class="text-link" href="/ventures/frizendo/">Frizendo</a>, a software development and digital services brand, in partnership with one of my closest friends. As Founder and CEO I built a team of developers and marketers.'] },
    { year: '2026', label: 'Mehakaura', h: '2026: Building Mehakaura', p: ['I wanted to build a business I could create and invest in independently. In 2026 I began developing <a class="text-link" href="/ventures/mehakaura/">Mehakaura</a>, my perfume brand, moving from providing services to creating a consumer brand.'] },
    { year: '2027', label: 'Construction', h: '2027: Leading Amir Construction Group', p: ['I now serve as CEO of <a class="text-link" href="/ventures/amir-construction-group/">Amir Construction Group</a>, a family business that draws on the engineering experience of my elder brother, building its presence in construction and property-related work.'] },
  ];
  pages.push({
    path: '/journey/',
    title: 'My Entrepreneurial Journey | Amir Hassan, Pakistan',
    description:
      'From Grade 7 business ideas to freelancing, Frizendo, Mehakaura and Amir Construction Group: the entrepreneurial journey of Amir Hassan.',
    ogImage: '/images/og/journey.jpg',
    about: true,
    crumbs: [HOME, { name: 'Journey', path: '/journey/' }],
    body: `
${pageHero({
  crumbs: [HOME, { name: 'Journey', path: '/journey/' }],
  eyebrow: 'My Entrepreneurial Journey',
  h1: 'The Entrepreneurial Journey of Amir Hassan: From Grade 7 to <em>Founder and CEO</em>',
  lead: 'My journey began with curiosity, ambition and a belief that I could build something of my own, even before I had the resources to do it.',
})}

<section class="section">
  <div class="container">
    <ol class="chapters">
      ${chapters.map((c) => `
      <li class="chapter">
        <p class="chapter-year reveal" aria-hidden="true">${c.year}<small>${c.label}</small></p>
        <div class="reveal">
          <h2>${c.h}</h2>
          ${c.p.map((t) => `<p>${t}</p>`).join('')}
        </div>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="split-sticky">
      ${sectionHead({ eyebrow: 'Principles', title: 'Five Principles Behind <em>My Journey</em>' })}
    </div>
    <div>${principlesHtml()}</div>
  </div>
</section>

${ctaBand({ title: 'Building something? <em>Let\'s talk.</em>', secondary: `<a class="btn btn-ghost" href="/ventures/">Explore the ventures</a>` })}
`,
  });

  /* ───────────── VENTURES OVERVIEW ───────────── */
  pages.push({
    path: '/ventures/',
    title: 'Ventures by Amir Hassan | Founder and CEO, Pakistan',
    description:
      'The ventures of Amir Hassan, Founder and CEO from Pakistan: Frizendo (software development), Mehakaura (perfume brand) and Amir Construction Group.',
    ogImage: '/images/og/ventures.jpg',
    pageType: 'CollectionPage',
    crumbs: [HOME, VENTURES],
    schema: [{
      '@type': 'ItemList',
      '@id': `${abs('/ventures/')}#list`,
      name: 'Ventures founded and led by Amir Hassan',
      itemListElement: ventures.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(v.path), name: v.name })),
    }],
    body: `
${pageHero({
  crumbs: [HOME, VENTURES],
  eyebrow: 'Ventures',
  h1: 'Ventures Founded and Led by Amir Hassan, <em>Founder and CEO</em>',
  lead: 'As a Founder and CEO from Pakistan, I build across three sectors: software development and digital services, a consumer perfume brand, and a family construction and property business.',
})}

<section class="section">
  <div class="container venture-rows">
    ${ventures.map((v) => `
    <article class="venture-row reveal">
      <div class="venture-row-art">${ventureArt[v.key]()}</div>
      <div>
        <ul class="kv">
          <li><span>Role</span><b>${v.role}</b></li>
          <li><span>Sector</span><b>${v.sector}</b></li>
          <li><span>${v.founded === 'Family business' ? 'Structure' : 'Started'}</span><b>${v.founded}</b></li>
        </ul>
        <h2>${v.name}</h2>
        <p>${{
          frizendo: 'Frizendo is an emerging software development and digital services brand founded in 2025 by Amir Hassan in partnership with one of his closest friends. It brings developers and marketers together so businesses can build, launch and grow online.',
          mehakaura: 'Mehakaura is a perfume brand founded by Amir Hassan. Development began in 2026 as a step beyond service businesses toward building a consumer brand of his own.',
          acg: 'Amir Construction Group is a family-owned construction and property business led by CEO Amir Hassan and built on the engineering experience of his elder brother.',
        }[v.key]}</p>
        <a class="btn btn-ghost" href="${v.path}">${v.cta} ${icons.arrow}</a>
      </div>
    </article>`).join('')}
  </div>
</section>

${ctaBand({ title: 'Partner with <em>my ventures</em>', text: 'For partnerships, client projects or collaboration with Frizendo, Mehakaura or Amir Construction Group, get in touch.' })}
`,
  });

  /* ───────────── FRIZENDO ───────────── */
  const fzCrumbs = [HOME, VENTURES, { name: 'Frizendo', path: '/ventures/frizendo/' }];
  pages.push({
    path: '/ventures/frizendo/',
    title: 'Frizendo | Software Development Company in Pakistan',
    description:
      'Frizendo is a Pakistani software development and digital services company founded by Amir Hassan. Web development, software and digital marketing.',
    ogImage: '/images/og/frizendo.jpg',
    crumbs: fzCrumbs,
    orgFull: orgFull('frizendo', {
      description: 'Frizendo is a Pakistani software development and digital services company that brings developers and marketers together so businesses can build, launch and grow online.',
      foundingDate: '2025',
      founder: { '@id': `${D}/#person` },
      knowsAbout: ['Website development', 'Software development', 'Digital marketing', 'SEO', 'Brand building'],
    }),
    body: `
${pageHero({
  crumbs: fzCrumbs,
  eyebrow: 'Software Development & Digital Services · Founded 2025',
  h1: 'Frizendo: Software Development and Digital Services Company in <em>Pakistan</em>',
  lead: 'Frizendo is an emerging software development and digital services brand founded in 2025 by Amir Hassan, Founder and CEO, in partnership with one of his closest friends. Frizendo brings developers and marketers together so businesses can build, launch and grow online.',
  aside: ventureArt.frizendo(),
})}

<section class="section">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Purpose', title: 'Why Frizendo <em>Exists</em>' })}</div>
    <div class="content-block reveal">
      <p>Amir built his skills through years of real freelancing and client work. Frizendo turns that experience into a team that delivers practical digital services to clients in Pakistan and internationally.</p>
      <p>Choosing a technology partner? Read <a class="text-link" href="/blog/how-to-choose-a-software-development-company-in-pakistan/">How to Choose a Software Development Company in Pakistan</a>.</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    ${sectionHead({ eyebrow: 'What Frizendo does', title: '<em>Services</em>' })}
    <ul class="service-grid">
      ${['Website and software development', 'Digital marketing and SEO', 'Brand and digital presence building'].map((s, i) => `<li class="service reveal"><span class="service-num">0${i + 1}</span><h3>${s}</h3></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Who leads it', title: '<em>Leadership</em>' })}</div>
    <div class="content-block reveal">
      <p>Frizendo is led by Amir Hassan, a Pakistani entrepreneur from Gilgit-Baltistan. <a class="text-link" href="/about/">Read Amir Hassan's story</a>.</p>
      ${config.ventureSites.frizendo ? `<p><a class="btn btn-ghost" href="${esc(config.ventureSites.frizendo)}" rel="noopener" target="_blank">Visit the Frizendo website ${icons.arrowUpRight}</a></p>` : ''}
    </div>
  </div>
</section>

${otherVentures('frizendo')}
${ctaBand({ title: 'Start a project with <em>Frizendo</em>', text: 'For websites, software or digital growth, send an enquiry and mention Frizendo.' })}
`,
  });

  /* ───────────── MEHAKAURA ───────────── */
  const mkCrumbs = [HOME, VENTURES, { name: 'Mehakaura', path: '/ventures/mehakaura/' }];
  pages.push({
    path: '/ventures/mehakaura/',
    title: 'Mehakaura | Perfume Brand from Pakistan by Amir Hassan',
    description:
      'Mehakaura is a Pakistani perfume brand created by entrepreneur Amir Hassan of Gilgit-Baltistan. Discover the story behind the brand.',
    ogImage: '/images/og/mehakaura.jpg',
    crumbs: mkCrumbs,
    orgFull: orgFull('mehakaura', {
      description: 'Mehakaura is a perfume brand from Pakistan founded by entrepreneur Amir Hassan.',
      foundingDate: '2026',
      founder: { '@id': `${D}/#person` },
    }),
    body: `
${pageHero({
  crumbs: mkCrumbs,
  eyebrow: 'Perfume Brand · Development began 2026',
  h1: 'Mehakaura: A Perfume Brand from <em>Pakistan</em>',
  lead: 'Mehakaura is a perfume brand founded by Amir Hassan. Development began in 2026 as a step beyond service businesses toward building a consumer brand of his own.',
  aside: ventureArt.mehakaura(),
})}

<section class="section">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Origin', title: 'The Story Behind <em>the Brand</em>' })}</div>
    <div class="content-block reveal">
      <p>After building experience in digital marketing and software, Amir wanted a business he could create and invest in independently. Mehakaura is that business: a Pakistani brand built from a founder's own vision.</p>
      <p>Read more: <a class="text-link" href="/blog/how-to-start-a-perfume-brand-in-pakistan/">How to Start a Perfume Brand in Pakistan</a>.</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Collection', title: 'Collection and <em>Ordering</em>' })}</div>
    <div class="reveal">
      <div class="status-note">${icons.spark}<p><strong>Mehakaura is currently in development.</strong> Fragrance names, notes, the collection and ordering details will be announced here at launch.</p></div>
      <p style="margin-top:1.5rem">Retailers, collaborators and press can register interest now.</p>
      <a class="btn btn-ghost" href="/contact/">Register interest ${icons.arrow}</a>
      ${config.ventureSites.mehakaura ? `<a class="btn btn-ghost" style="margin-left:.6rem" href="${esc(config.ventureSites.mehakaura)}" rel="noopener" target="_blank">Visit Mehakaura ${icons.arrowUpRight}</a>` : ''}
    </div>
  </div>
</section>

${otherVentures('mehakaura')}
${ctaBand({ title: 'Collaborate with <em>Mehakaura</em>', text: 'For retail, collaboration or media enquiries about Mehakaura, get in touch.' })}
`,
  });

  /* ───────────── AMIR CONSTRUCTION GROUP ───────────── */
  const cgCrumbs = [HOME, VENTURES, { name: 'Amir Construction Group', path: '/ventures/amir-construction-group/' }];
  pages.push({
    path: '/ventures/amir-construction-group/',
    title: 'Amir Construction Group | Construction Company, Pakistan',
    description:
      'Amir Construction Group is a family construction and property business in Pakistan led by CEO Amir Hassan, drawing on engineering expertise.',
    ogImage: '/images/og/amir-construction-group.jpg',
    crumbs: cgCrumbs,
    orgFull: orgFull('acg', {
      description: 'Amir Construction Group is a family-owned construction and property business in Pakistan led by CEO Amir Hassan.',
      knowsAbout: ['Construction projects', 'Property-related work', 'Engineering-led planning and delivery'],
    }),
    body: `
${pageHero({
  crumbs: cgCrumbs,
  eyebrow: 'Construction & Property · Family business',
  h1: 'Amir Construction Group: Construction and Property Business in <em>Pakistan</em>',
  lead: 'Amir Construction Group is a family-owned construction and property business led by CEO Amir Hassan and built on the engineering experience of his elder brother. The group is focused on building its presence in construction and property-related work across Pakistan.',
  aside: ventureArt.acg(),
})}

<section class="section section-alt">
  <div class="container">
    ${sectionHead({ eyebrow: 'Capabilities', title: 'What <em>We Do</em>' })}
    <ul class="service-grid">
      ${['Construction projects', 'Property-related work', 'Engineering-led planning and delivery'].map((s, i) => `<li class="service reveal"><span class="service-num">0${i + 1}</span><h3>${s}</h3></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Who leads it', title: '<em>Leadership</em>' })}</div>
    <div class="content-block reveal">
      <p>Amir Hassan serves as CEO, bringing business, brand and management focus, while engineering guidance comes from his elder brother.</p>
      <p><a class="text-link" href="/about/">Read Amir Hassan's story</a> or follow <a class="text-link" href="/journey/">the journey to CEO</a>.</p>
      ${config.ventureSites.acg ? `<p><a class="btn btn-ghost" href="${esc(config.ventureSites.acg)}" rel="noopener" target="_blank">Visit the company website ${icons.arrowUpRight}</a></p>` : ''}
    </div>
  </div>
</section>

${otherVentures('acg')}
${ctaBand({ title: 'Discuss a <em>project</em>', text: 'For construction or property-related enquiries with Amir Construction Group, get in touch.' })}
`,
  });

  /* ───────────── GILGIT-BALTISTAN ───────────── */
  const gbCrumbs = [HOME, { name: 'Gilgit-Baltistan Entrepreneur', path: '/gilgit-baltistan-entrepreneur/' }];
  pages.push({
    path: '/gilgit-baltistan-entrepreneur/',
    title: 'Entrepreneur from Gilgit-Baltistan | Amir Hassan',
    description:
      'Amir Hassan shares his journey as an entrepreneur from Gilgit-Baltistan and why young people from the region can build global businesses.',
    ogImage: '/images/og/gilgit-baltistan.jpg',
    about: true,
    crumbs: gbCrumbs,
    body: `
<section class="page-hero gb-hero" style="padding-bottom:clamp(10rem,20vw,16rem)">
  <div class="page-hero-glow" aria-hidden="true"></div>
  <div class="container">
    ${breadcrumbs(gbCrumbs)}
    <p class="eyebrow reveal">Gilgit-Baltistan · Northern Pakistan</p>
    <h1 class="reveal">Entrepreneurship in Gilgit-Baltistan: A Young Founder's <em>Perspective</em></h1>
    <p class="lead reveal">Gilgit-Baltistan is my home and the place my journey began. I started with limited resources, learned digital skills, trained with Binary Hub, one of the region's major IT companies, and built a business from the north of Pakistan.</p>
  </div>
  ${mountains()}
</section>

<section class="section">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Perspective', title: 'Why Gilgit-Baltistan Can Produce <em>Global Entrepreneurs</em>' })}</div>
    <div class="content-block reveal">
      <p>Digital skills and the internet mean a young person in Gilgit-Baltistan can serve clients in Pakistan and around the world. Freelancing, mentorship and technology gave me a way to start without a large investment.</p>
      <p>Read the longer essay: <a class="text-link" href="/blog/why-gilgit-baltistan-can-produce-global-entrepreneurs/">Why Gilgit-Baltistan Can Produce Global Entrepreneurs</a>.</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="split-sticky">${sectionHead({ eyebrow: 'Advice', title: 'Advice for Young People in <em>Gilgit-Baltistan</em>' })}</div>
    <ul class="check-list">
      ${['Start with a skill you can use to earn, then reinvest.', 'Find mentors, and share what you learn.', 'Treat rejection as training.', 'Keep studying while you build.'].map((a) => `<li class="reveal">${icons.check}<span>${a}</span></li>`).join('')}
    </ul>
  </div>
</section>

${ctaBand({ title: "Let's <em>Connect</em>", text: 'If you are a young person, student or business from Gilgit-Baltistan and want to collaborate or learn, contact me.', button: 'Contact Amir Hassan' })}
`,
  });

  /* ───────────── BLOG INDEX ───────────── */
  pages.push({
    path: '/blog/',
    title: 'Blog & Insights | Amir Hassan, Pakistani Entrepreneur',
    description:
      'Articles by Amir Hassan on business ideas in Pakistan, freelancing, digital marketing and becoming a young entrepreneur from Gilgit-Baltistan.',
    ogImage: '/images/og/blog.jpg',
    pageType: 'CollectionPage',
    crumbs: [HOME, { name: 'Blog', path: '/blog/' }],
    schema: [{
      '@type': 'Blog',
      '@id': `${abs('/blog/')}#blog`,
      name: 'Amir Hassan: Blog & Insights',
      url: abs('/blog/'),
      author: { '@id': `${D}/#person` },
      blogPost: posts.map((p) => ({ '@type': 'BlogPosting', '@id': `${abs(p.path)}#article`, headline: p.title, url: abs(p.path), datePublished: p.date, author: { '@id': `${D}/#person` } })),
    }],
    body: `
${pageHero({
  crumbs: [HOME, { name: 'Blog', path: '/blog/' }],
  eyebrow: 'Blog & Insights',
  h1: 'Insights on Business, Freelancing and <em>Entrepreneurship in Pakistan</em>',
  lead: 'Practical, honest lessons from building ventures in Pakistan: business ideas, freelancing, digital marketing and growing as a young founder.',
})}
<section class="section">
  <div class="container">
    <div class="blog-grid">
      ${posts.map((p, i) => blogCard(p, { headingTag: 'h2', featured: i === 0 })).join('')}
    </div>
  </div>
</section>
${ctaBand({ title: 'Have a story or <em>question?</em>', text: 'For collaborations, guest features or media enquiries, get in touch.' })}
`,
  });

  /* ───────────── MEDIA ───────────── */
  const shortBio = 'Amir Hassan is a Pakistani entrepreneur from Gilgit-Baltistan and the Founder and CEO of Frizendo, Founder of Mehakaura, and CEO of Amir Construction Group.';
  const longBio = 'Amir Hassan is a Pakistani entrepreneur, digital marketing professional and business builder from Gilgit-Baltistan. He began exploring business in 2022, started freelancing with national and international clients, learned through mentorship at Binary Hub, one of Gilgit-Baltistan\'s major IT companies, and went on to found Frizendo, a software development and digital services brand, in 2025. In 2026 he began building Mehakaura, his own perfume brand, and he leads Amir Construction Group, the family construction and property business, as CEO.';
  pages.push({
    path: '/media/',
    title: 'Press & Media | Amir Hassan, Entrepreneur from Pakistan',
    description:
      'Press and media resources for Amir Hassan, entrepreneur from Gilgit-Baltistan: official bios, key facts, speaking topics and media enquiries.',
    ogImage: '/images/og/media.jpg',
    about: true,
    crumbs: [HOME, { name: 'Media', path: '/media/' }],
    body: `
${pageHero({
  crumbs: [HOME, { name: 'Media', path: '/media/' }],
  eyebrow: 'Press & Media',
  h1: 'Press and Media: Amir Hassan, <em>Entrepreneur</em>',
  lead: 'Official information for journalists, podcast hosts, event organisers and youth platforms. Please use the bios and facts below so details stay accurate.',
})}

<section class="section">
  <div class="container media-grid">
    <div>
      <div class="panel reveal">
        <h2>Short bio</h2>
        <p class="bio-text" id="bio-short">${shortBio}</p>
        <button class="btn btn-ghost btn-sm copy-btn" type="button" data-copy="#bio-short" data-status="bio-short-status">${icons.link} Copy short bio</button>
        <p class="form-note" id="bio-short-status" role="status"></p>
      </div>
      <div class="panel reveal">
        <h2>Full bio</h2>
        <p class="bio-text" id="bio-long">${longBio}</p>
        <button class="btn btn-ghost btn-sm copy-btn" type="button" data-copy="#bio-long" data-status="bio-long-status">${icons.link} Copy full bio</button>
        <p class="form-note" id="bio-long-status" role="status"></p>
      </div>
      <div class="panel reveal">
        <h2>Key facts</h2>
        <ul class="topic-list">
          <li>${icons.check}<span><strong>Name:</strong> Amir Hassan</span></li>
          <li>${icons.check}<span><strong>From:</strong> Gilgit-Baltistan, Pakistan</span></li>
          <li>${icons.check}<span><strong>Roles:</strong> Founder and CEO, <a class="text-link" href="/ventures/frizendo/">Frizendo</a> (2025) · Founder, <a class="text-link" href="/ventures/mehakaura/">Mehakaura</a> (development began 2026) · CEO, <a class="text-link" href="/ventures/amir-construction-group/">Amir Construction Group</a></span></li>
          <li>${icons.check}<span><strong>Journey:</strong> Began exploring business in 2022 (Grade 7); freelancing in digital marketing from late 2022; digital marketing mentee at Binary Hub from 2023. <a class="text-link" href="/journey/">Full timeline</a></span></li>
          <li>${icons.check}<span><strong>Education:</strong> Preparing to pursue I.Com in Pakistan</span></li>
        </ul>
      </div>
      <div class="panel reveal">
        <h2>Topics Amir can speak on</h2>
        <ul class="topic-list">
          ${['Becoming a young entrepreneur in Pakistan', 'Entrepreneurship and opportunity in Gilgit-Baltistan', 'From freelancing to founding a company', 'Building with limited resources', 'Turning rejection into resilience', 'Balancing education and entrepreneurship'].map((t) => `<li>${icons.mic}<span>${t}</span></li>`).join('')}
        </ul>
      </div>
      <div class="panel reveal">
        <h2 class="icon-h">${icons.news} Features and coverage</h2>
        <p>Media features, interviews and podcast appearances will be listed here as they are published. If you have featured Amir Hassan, please <a class="text-link" href="/contact/">let us know</a> so we can link to your story.</p>
      </div>
    </div>
    <aside class="split-sticky" aria-label="Press kit">
      <div class="panel reveal">
        <div class="headshot">${portrait({ alt: 'Amir Hassan, Pakistani entrepreneur, official headshot', sizes: '(max-width: 960px) 90vw, 320px' })}</div>
        <a class="btn btn-ghost btn-sm" href="${PORTRAIT.base}-1200.webp" download="amir-hassan-pakistani-entrepreneur.webp">${icons.download} Download headshot</a>
      </div>
      <div class="panel reveal">
        <h2>Media enquiries</h2>
        <p>For interviews, features and speaking invitations, send a message with your outlet, topic and deadline.</p>
        <a class="btn btn-primary btn-sm" href="/contact/">Contact for media ${icons.arrow}</a>
      </div>
    </aside>
  </div>
</section>
`,
  });

  /* ───────────── CONTACT ───────────── */
  const channels = [
    config.email && { href: `mailto:${config.email}`, icon: 'mail', label: config.email },
    config.whatsapp && { href: `https://wa.me/${config.whatsapp}`, icon: 'whatsapp', label: 'WhatsApp' },
    ...socials().map((s) => ({ href: s.url, icon: s.key, label: s.label, ext: true })),
  ].filter(Boolean);
  pages.push({
    path: '/contact/',
    title: 'Contact Amir Hassan | Entrepreneur, Pakistan',
    description: 'Contact Amir Hassan for business collaboration, partnerships, media and speaking enquiries.',
    ogImage: '/images/og/contact.jpg',
    pageType: 'ContactPage',
    crumbs: [HOME, { name: 'Contact', path: '/contact/' }],
    body: `
${pageHero({
  crumbs: [HOME, { name: 'Contact', path: '/contact/' }],
  eyebrow: 'Contact',
  h1: 'Contact <em>Amir Hassan</em>',
  lead: 'For business collaboration, partnerships, media features and speaking invitations, send a message using the form.',
})}

<section class="section">
  <div class="container media-grid">
    <div class="reveal">
      <ul class="enquiry-types">
        <li>${icons.handshake}<b>Business collaboration</b><span>Projects and joint initiatives</span></li>
        <li>${icons.spark}<b>Partnerships</b><span>With Frizendo, Mehakaura or Amir Construction Group</span></li>
        <li>${icons.news}<b>Media features</b><span>Interviews, articles and podcasts</span></li>
        <li>${icons.mic}<b>Speaking invitations</b><span>Events, schools and youth platforms</span></li>
      </ul>
      <form class="form panel" data-contact-form action="${esc(config.formEndpoint || (config.email ? `mailto:${config.email}` : ''))}" method="post" data-endpoint="${esc(config.formEndpoint)}" data-email="${esc(config.email)}" novalidate>
        <div class="form-row">
          <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" type="text" autocomplete="name" required placeholder="Your name"></div>
          <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="f-enquiry">Enquiry type</label>
            <select id="f-enquiry" name="enquiry" required>
              <option value="Business collaboration">Business collaboration</option>
              <option value="Partnership">Partnership</option>
              <option value="Media feature">Media feature</option>
              <option value="Speaking invitation">Speaking invitation</option>
              <option value="Frizendo project">Frizendo project</option>
              <option value="Mehakaura">Mehakaura</option>
              <option value="Amir Construction Group">Amir Construction Group</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div class="field"><label for="f-org">Organisation <span style="font-weight:500;color:var(--muted)">(optional)</span></label><input id="f-org" name="organisation" type="text" autocomplete="organization" placeholder="Company or outlet"></div>
        </div>
        <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" required placeholder="Tell me about your idea, project or invitation…"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this field empty</label><input id="f-hp" name="company_website" type="text" tabindex="-1" autocomplete="off"></div>
        <div><button class="btn btn-primary" type="submit">Send message ${icons.arrow}</button></div>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p class="form-note">Your details are used only to reply to your enquiry.</p>
      </form>
    </div>
    <aside class="split-sticky" aria-label="Other ways to connect">
      ${channels.length ? `<div class="panel reveal"><h2>Direct channels</h2><ul class="channel-list">${channels.map((c) => `<li><a href="${esc(c.href)}"${c.ext ? ' rel="me noopener" target="_blank"' : ''}>${icons[c.icon]}<span>${esc(c.label)}</span></a></li>`).join('')}</ul></div>` : ''}
      <div class="panel reveal">
        <h2 class="icon-h">${icons.pin} Based in</h2>
        <p>Gilgit-Baltistan, Pakistan. Working with partners across Pakistan and internationally.</p>
      </div>
      <div class="panel reveal">
        <h2>For journalists</h2>
        <p>Official bios, key facts and a headshot are on the <a class="text-link" href="/media/">Press &amp; Media page</a>.</p>
      </div>
    </aside>
  </div>
</section>
`,
  });

  return pages;
}

export const notFoundPage = () => ({
  path: '/404.html',
  title: 'Page not found | Amir Hassan',
  description: 'The page you are looking for could not be found. Explore the ventures, journey and blog of Amir Hassan instead.',
  noindex: true,
  body: `
<section class="notfound">
  <div class="container">
    <p class="big">404</p>
    <h1>This page could not be found</h1>
    <p class="lead" style="margin:0 auto 2rem">The link may be outdated. Explore the main sections instead.</p>
    <div class="btn-row" style="justify-content:center">
      <a class="btn btn-primary" href="/">Go to homepage ${icons.arrow}</a>
      <a class="btn btn-ghost" href="/ventures/">View ventures</a>
      <a class="btn btn-ghost" href="/blog/">Read the blog</a>
    </div>
  </div>
</section>`,
});
