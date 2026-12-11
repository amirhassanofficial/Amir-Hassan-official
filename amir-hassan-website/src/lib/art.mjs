// Original vector artwork for the brand. Lightweight, crisp at any size,
// and decorative only (aria-hidden). Real photography can replace any of it later.

let uid = 0;
const id = (p) => `${p}${++uid}`;

/** Monogram logo mark */
export const logoMark = () => {
  const g = id('lm');
  return `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
  <rect x="1" y="1" width="38" height="38" rx="11" fill="none" stroke="url(#${g})" stroke-width="1.5"/>
  <path d="M10 28 16.2 12h1.6L24 28M12.6 22.4h8.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M25 12v16M31 12v16M25 20h6" fill="none" stroke="#D6A84B" stroke-width="2" stroke-linecap="round"/>
  <defs><linearGradient id="${g}" x1="0" y1="0" x2="40" y2="40"><stop offset="0" stop-color="#00D4FF"/><stop offset="1" stop-color="#D6A84B"/></linearGradient></defs>
</svg>`;
};

/** Layered Karakoram-style ridgeline — the Gilgit-Baltistan signature. */
export const mountains = (cls = '') => {
  const g1 = id('mt'), g2 = id('mt'), g3 = id('mt');
  return `<svg class="mountains ${cls}" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${g1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16233d"/><stop offset="1" stop-color="#0b1222"/></linearGradient>
    <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f182c"/><stop offset="1" stop-color="#080D1A"/></linearGradient>
    <linearGradient id="${g3}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00D4FF" stop-opacity="0"/><stop offset=".35" stop-color="#00D4FF" stop-opacity=".75"/><stop offset=".63" stop-color="#D6A84B" stop-opacity=".8"/><stop offset="1" stop-color="#D6A84B" stop-opacity="0"/></linearGradient>
  </defs>
  <path fill="url(#${g1})" d="M0 220 80 190l60 15 70-55 50 25 70-65 50 30 50-45 40 25 70-60 60 55 60-25 60 40 70-60 60 35 60-65 50 55 70-15 60 45 60-40 60 35 70-20 70 40 90-20v200H0z"/>
  <path fill="none" stroke="url(#${g3})" stroke-width="1.4" d="M0 220 80 190l60 15 70-55 50 25 70-65 50 30 50-45 40 25 70-60 60 55 60-25 60 40 70-60 60 35 60-65 50 55 70-15 60 45 60-40 60 35 70-20 70 40 90-20"/>
  <circle cx="910" cy="40" r="3" fill="#D6A84B"/><circle cx="910" cy="40" r="9" fill="#D6A84B" opacity=".18"/>
  <path fill="url(#${g2})" d="M0 262 100 236l70 15 80-46 70 35 80-40 70 30 90-45 80 40 80-30 80 40 80-35 80 40 80-30 80 35 80-30 90 35 80-25 70 15v80H0z"/>
</svg>`;
};

/** Frizendo — software & digital services: connected nodes + code brackets */
export const artFrizendo = () => {
  const g = id('fz'), r = id('fz');
  const nodes = [[60,70],[150,40],[240,90],[110,150],[210,170],[300,140],[80,230],[180,250],[290,220]];
  const edges = [[0,1],[1,2],[0,3],[3,4],[2,5],[4,5],[3,6],[6,7],[4,7],[7,8],[5,8],[1,3],[2,4]];
  return `<svg class="venture-art" viewBox="0 0 360 300" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${r}" cx=".55" cy=".45" r=".6"><stop offset="0" stop-color="#00D4FF" stop-opacity=".28"/><stop offset="1" stop-color="#00D4FF" stop-opacity="0"/></radialGradient>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00D4FF"/><stop offset="1" stop-color="#5B8CFF"/></linearGradient>
  </defs>
  <rect width="360" height="300" fill="url(#${r})"/>
  ${edges.map(([a,b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#00D4FF" stroke-opacity=".28" stroke-width="1"/>`).join('')}
  ${nodes.map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 1 ? 5 : 3.2}" fill="${i === 4 ? '#D6A84B' : 'url(#' + g + ')'}"/>`).join('')}
  <g fill="none" stroke="url(#${g})" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(126 96)">
    <path d="M28 18 4 54l24 36"/><path d="M80 18l24 36-24 36"/><path d="M64 10 46 98" stroke="#D6A84B"/>
  </g>
</svg>`;
};

/** Mehakaura — perfume brand: fine-line bottle with gold mist */
export const artMehakaura = () => {
  const g = id('mk'), r = id('mk'), gl = id('mk');
  const mist = Array.from({ length: 22 }, (_, i) => {
    const a = (i * 137.5) % 360, d = 18 + (i * 7) % 60;
    const x = 238 + Math.cos(a * Math.PI / 180) * d * 1.2, y = 70 + Math.sin(a * Math.PI / 180) * d * 0.7;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + (i % 3) * 0.7).toFixed(1)}" fill="#D6A84B" opacity="${(0.25 + (i % 4) * 0.15).toFixed(2)}"/>`;
  }).join('');
  return `<svg class="venture-art" viewBox="0 0 360 300" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${r}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#D6A84B" stop-opacity=".26"/><stop offset="1" stop-color="#D6A84B" stop-opacity="0"/></radialGradient>
    <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D58C"/><stop offset="1" stop-color="#B07F2A"/></linearGradient>
    <linearGradient id="${gl}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D6A84B" stop-opacity=".22"/><stop offset="1" stop-color="#D6A84B" stop-opacity=".04"/></linearGradient>
  </defs>
  <rect width="360" height="300" fill="url(#${r})"/>
  ${mist}
  <g stroke="url(#${g})" stroke-width="2" fill="none" stroke-linejoin="round">
    <rect x="160" y="54" width="40" height="30" rx="4" fill="#1a1508"/>
    <path d="M168 84v14h24V84"/>
    <rect x="118" y="98" width="124" height="160" rx="26" fill="url(#${gl})"/>
    <path d="M136 120v116" stroke-opacity=".5"/>
    <rect x="148" y="160" width="64" height="40" rx="3" stroke-opacity=".7"/>
  </g>
  <text x="180" y="185" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="16" fill="#F3D58C">M</text>
</svg>`;
};

/** Amir Construction Group — architectural blueprint & crane */
export const artConstruction = () => {
  const r = id('cg'), gr = id('cg'), g = id('cg');
  return `<svg class="venture-art" viewBox="0 0 360 300" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${r}" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#7FA7C9" stop-opacity=".22"/><stop offset="1" stop-color="#7FA7C9" stop-opacity="0"/></radialGradient>
    <pattern id="${gr}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="#7FA7C9" stroke-opacity=".12" stroke-width="1"/></pattern>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9D8E6"/><stop offset="1" stop-color="#7FA7C9"/></linearGradient>
  </defs>
  <rect width="360" height="300" fill="url(#${gr})"/><rect width="360" height="300" fill="url(#${r})"/>
  <g fill="none" stroke="url(#${g})" stroke-width="1.6" stroke-linejoin="round">
    <path d="M70 255V40M70 40h200M70 62l22-22M92 40v22H70"/>
    <path d="M70 40 48 62h22"/>
    <path d="M230 40v58" stroke="#D6A84B" stroke-dasharray="3 4"/>
    <rect x="218" y="98" width="24" height="16" fill="#1a1508" stroke="#D6A84B"/>
    <path d="M60 255h240"/>
    <path d="M120 255V150h70v105M190 255V115h70v140"/>
    ${[0,1,2,3].map(i => `<path d="M132 ${168 + i*22}h18M160 ${168 + i*22}h18"/>`).join('')}
    ${[0,1,2,3,4].map(i => `<path d="M202 ${130 + i*24}h18M230 ${130 + i*24}h18"/>`).join('')}
  </g>
  <path d="M70 40v215" stroke="#7FA7C9" stroke-opacity=".35" stroke-width="10"/>
  ${[0,1,2,3,4,5,6,7,8].map(i => `<path d="M65 ${50 + i*22}l10 11M75 ${50 + i*22}l-10 11" stroke="#C9D8E6" stroke-opacity=".5" stroke-width="1"/>`).join('')}
</svg>`;
};

export const ventureArt = { frizendo: artFrizendo, mehakaura: artMehakaura, acg: artConstruction };

/** Generated blog cover (written to /images/blog/<slug>.svg). */
export const blogCover = (post, index) => {
  const themes = {
    freelancing: ['#00D4FF', '#5B8CFF'],
    ideas: ['#D6A84B', '#F3D58C'],
    founders: ['#00D4FF', '#D6A84B'],
    gilgit: ['#7FD8E8', '#D6A84B'],
    software: ['#00D4FF', '#2E6BFF'],
    brand: ['#D6A84B', '#E8B5A0'],
    learning: ['#9AA8FF', '#00D4FF'],
  };
  const [c1, c2] = themes[post.theme] || themes.founders;
  const num = String(index + 1).padStart(2, '0');
  const pattern = {
    freelancing: `${Array.from({ length: 9 }, (_, i) => `<circle cx="1180" cy="430" r="${60 + i * 52}" fill="none" stroke="${c1}" stroke-opacity="${(0.32 - i * 0.03).toFixed(2)}"/>`).join('')}`,
    ideas: `${Array.from({ length: 7 }, (_, i) => `<rect x="${900 + i * 40}" y="${150 + i * 40}" width="${520 - i * 80}" height="${520 - i * 80}" rx="24" fill="none" stroke="${c1}" stroke-opacity="${(0.4 - i * 0.05).toFixed(2)}" transform="rotate(${i * 6} 1160 410)"/>`).join('')}`,
    founders: `${Array.from({ length: 12 }, (_, i) => `<path d="M${780 + i * 60} 900 L${1160} 200" stroke="${i % 2 ? c2 : c1}" stroke-opacity=".28"/>`).join('')}<circle cx="1160" cy="200" r="10" fill="${c2}"/>`,
    gilgit: `<path d="M600 760 760 560l70 60 140-230 90 110 120-190 110 160 90-80 220 330v40H600z" fill="${c1}" fill-opacity=".08" stroke="${c1}" stroke-opacity=".6" stroke-width="2"/><path d="M700 800 860 650l90 50 120-150 110 120 90-60 230 190z" fill="#080D1A" stroke="${c2}" stroke-opacity=".5" stroke-width="2"/><circle cx="1080" cy="320" r="8" fill="${c2}"/>`,
    software: `${Array.from({ length: 8 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${820 + c * 62}" y="${120 + r * 62}" width="40" height="40" rx="8" fill="${(r * 3 + c * 7) % 11 === 0 ? c2 : 'none'}" fill-opacity=".55" stroke="${c1}" stroke-opacity="${((r + c) % 4) * 0.08 + 0.12}"/>`).join('')).join('')}`,
    brand: `<rect x="1020" y="300" width="230" height="380" rx="60" fill="${c1}" fill-opacity=".08" stroke="${c1}" stroke-opacity=".7" stroke-width="2"/><rect x="1095" y="230" width="80" height="70" rx="8" fill="none" stroke="${c1}" stroke-opacity=".7" stroke-width="2"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(1135 + Math.cos(i * 2.4) * (60 + i * 9)).toFixed(0)}" cy="${(200 + Math.sin(i * 2.4) * (30 + i * 5)).toFixed(0)}" r="${2 + (i % 3)}" fill="${c2}" opacity=".5"/>`).join('')}`,
    learning: `${Array.from({ length: 10 }, (_, i) => `<path d="M800 ${700 - i * 50} Q1100 ${560 - i * 60} 1500 ${640 - i * 70}" fill="none" stroke="${i % 3 ? c1 : c2}" stroke-opacity="${(0.15 + (i % 4) * 0.1).toFixed(2)}" stroke-width="2"/>`).join('')}`,
  }[post.theme] || '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-label="${post.coverAlt}">
  <defs>
    <radialGradient id="a" cx=".75" cy=".4" r=".7"><stop offset="0" stop-color="${c1}" stop-opacity=".32"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx=".1" cy="1" r=".6"><stop offset="0" stop-color="${c2}" stop-opacity=".18"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="#0A1020"/>
  <rect width="1600" height="900" fill="url(#a)"/><rect width="1600" height="900" fill="url(#b)"/>
  <g stroke-width="1.5">${pattern}</g>
  <text x="110" y="760" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="340" fill="none" stroke="${c2}" stroke-opacity=".55" stroke-width="2">${num}</text>
  <path d="M112 150h120" stroke="${c2}" stroke-width="4"/>
</svg>`;
};
