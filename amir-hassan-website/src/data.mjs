// Structured content shared across pages. Source of truth: the SEO Strategy & On-Page Content Pack.

export const ventures = [
  {
    key: 'frizendo',
    name: 'Frizendo',
    path: '/ventures/frizendo/',
    role: 'Founder and CEO',
    sector: 'Software Development & Digital Services',
    founded: '2025',
    accent: 'cyan',
    short:
      'A software development and digital services company that brings developers and marketers together to build websites, software and growth for businesses.',
    cta: 'Explore Frizendo',
  },
  {
    key: 'mehakaura',
    name: 'Mehakaura',
    path: '/ventures/mehakaura/',
    role: 'Founder',
    sector: 'Perfume Brand',
    founded: '2026',
    accent: 'gold',
    short: 'A perfume brand created to move beyond services into a consumer brand of my own.',
    cta: 'Discover Mehakaura',
  },
  {
    key: 'acg',
    name: 'Amir Construction Group',
    path: '/ventures/amir-construction-group/',
    role: 'CEO',
    sector: 'Construction & Property Business',
    founded: 'Family business',
    accent: 'steel',
    short:
      'A family construction and property business combining engineering experience with long-term business leadership.',
    cta: 'View Amir Construction Group',
  },
];

export const timeline = [
  { year: '2022', title: 'Exploring entrepreneurship', text: 'Started exploring entrepreneurship and presenting business ideas in Grade 7.' },
  { year: 'Late 2022', title: 'Freelancing begins', text: 'Began freelancing in digital marketing for national and international clients.' },
  { year: '2023', title: 'Learning through mentorship', text: 'Joined Binary Hub in Gilgit-Baltistan as a digital marketing mentee and continued learning through a freelancing mentorship programme in Pakistan.' },
  { year: '2025', title: 'Founded Frizendo', text: 'Founded Frizendo as a software development and digital services brand.' },
  { year: '2026', title: 'Building Mehakaura', text: 'Began developing Mehakaura, my own perfume brand.' },
  { year: '2027', title: 'Leading Amir Construction Group', text: 'Leading Amir Construction Group as CEO.' },
];

export const principles = [
  { title: 'Resilience', text: 'A rejected idea can become the reason to grow stronger.' },
  { title: 'Learning by doing', text: 'Real projects, client relationships and continuous learning.' },
  { title: 'Building with limited resources', text: 'Start small, with discipline.' },
  { title: 'Education alongside entrepreneurship', text: 'Each strengthens the other.' },
  { title: 'Long-term thinking', text: 'Build credible brands that create value.' },
];

export const interests = [
  'Entrepreneurship',
  'Business management',
  'Digital marketing',
  'Technology',
  'Brand development',
  'Innovation',
];

export const faq = [
  {
    q: 'Who is Amir Hassan?',
    a: 'Amir Hassan is a young Pakistani entrepreneur from Gilgit-Baltistan, Founder and CEO of Frizendo, founder of the perfume brand Mehakaura and CEO of Amir Construction Group.',
  },
  {
    q: 'What companies does Amir Hassan own?',
    a: 'He is Founder and CEO of Frizendo, a software development and digital services brand; founder of Mehakaura, a perfume brand; and CEO of Amir Construction Group, a family construction and property business.',
  },
  { q: 'Where is Amir Hassan from?', a: 'He is from Gilgit-Baltistan, Pakistan.' },
  {
    q: 'When did Amir Hassan start his entrepreneurial journey?',
    a: 'He started exploring business in 2022 in Grade 7, began freelancing in digital marketing at the end of 2022 and founded Frizendo in 2025.',
  },
  {
    q: 'What is Frizendo?',
    a: 'Frizendo is a software development and digital services brand founded in 2025 that brings developers and marketers together to serve clients.',
  },
  { q: 'What is Mehakaura?', a: 'Mehakaura is a perfume brand created by Amir Hassan, with development beginning in 2026.' },
  {
    q: 'How can I contact Amir Hassan?',
    a: 'Use the form on the Contact page for business, partnership, media or speaking enquiries.',
  },
];

// Portfolio gallery. Source photos: src/portfolio/<file>.jpg (converted to WebP at build).
// w/h are the original dimensions (used for aspect ratio, prevents layout shift).
export const portfolioCategories = [
  { key: 'speaking', label: 'Teaching & Speaking' },
  { key: 'milestones', label: 'Team & Milestones' },
  { key: 'results', label: 'Marketing Results' },
  { key: 'founder', label: 'Founder Life' },
];

export const portfolio = [
  { file: 'amir-hassan-speaking-on-stage-with-youth-1', w: 816, h: 1088, cat: 'speaking', title: 'Speaking on stage with youth', alt: 'Amir Hassan speaking on stage to young people', home: true },
  { file: 'amir-hassan-teaching-digital-marketing-1', w: 864, h: 1152, cat: 'speaking', title: 'Teaching a digital marketing session', alt: 'Amir Hassan teaching a digital marketing session to students', home: true },
  { file: 'amir-hassan-collaboration-signing-web-design-tech-company', w: 960, h: 1280, cat: 'milestones', title: 'Signing a collaboration with a web design and tech company', alt: 'Amir Hassan signing a collaboration agreement with a web design and technology company', home: true },
  { file: 'amir-hassan-team-meeting-1', w: 1600, h: 1200, cat: 'milestones', title: 'Meeting with the team', alt: 'Amir Hassan leading a meeting with a large team around a conference table', home: true },
  { file: 'amir-hassan-appreciation-certificate', w: 1280, h: 1072, cat: 'milestones', title: 'Receiving an appreciation certificate', alt: 'Amir Hassan receiving an appreciation certificate', home: true },
  { file: 'amir-hassan-with-founder-of-binary-hub', w: 960, h: 1280, cat: 'milestones', title: 'With the founder of Binary Hub', alt: 'Amir Hassan with the founder of Binary Hub beside a mountain lake', home: true },
  { file: 'amir-hassan-teaching-digital-marketing-3', w: 715, h: 715, cat: 'speaking', title: 'Digital marketing training session', alt: 'Amir Hassan presenting to a room of digital marketing trainees', home: true },
  { file: 'amir-hassan-founder-portrait-3', w: 960, h: 1280, cat: 'founder', title: 'Amir Hassan, founder', alt: 'Amir Hassan, Pakistani entrepreneur, seated beside a bookshelf', home: true },
  { file: 'amir-hassan-teaching-digital-marketing-2', w: 715, h: 536, cat: 'speaking', title: 'Presenting a digital marketing class', alt: 'Amir Hassan presenting a digital marketing class with slides on screen' },
  { file: 'amir-hassan-teaching-digital-marketing-4', w: 715, h: 536, cat: 'speaking', title: 'Interactive digital marketing workshop', alt: 'Amir Hassan running an interactive digital marketing workshop' },
  { file: 'amir-hassan-speaking-on-stage-with-youth-2', w: 816, h: 1088, cat: 'speaking', title: 'Addressing a youth audience', alt: 'Amir Hassan addressing a youth audience from the podium' },
  { file: 'amir-hassan-team-meeting-2', w: 1600, h: 1200, cat: 'milestones', title: 'Team session', alt: 'Amir Hassan in a team session with participants around a conference table' },
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    file: `marketing-team-results-${n}`,
    w: [816, 821, 1033, 1022, 794, 896, 1053, 893][n - 1],
    h: [1600, 1600, 1599, 1078, 1600, 1600, 1600, 1600][n - 1],
    cat: 'results',
    title: 'Marketing team results: platform analytics',
    alt: `Social media analytics dashboard showing results delivered by Amir Hassan's marketing team (${n} of 8)`,
  })),
  { file: 'amir-hassan-founder-portrait-1', w: 960, h: 1280, cat: 'founder', title: 'Amir Hassan', alt: 'Portrait of Amir Hassan, young Pakistani entrepreneur' },
  { file: 'amir-hassan-founder-portrait-2', w: 960, h: 1280, cat: 'founder', title: 'Amir Hassan outdoors', alt: 'Amir Hassan seated outdoors in a garden' },
  { file: 'amir-hassan-founder-portrait-4', w: 960, h: 1280, cat: 'founder', title: 'Amir Hassan, founder', alt: 'Amir Hassan seated beside a bookshelf with flowers' },
  { file: 'amir-hassan-founder-portrait-5', w: 960, h: 1280, cat: 'founder', title: 'Amir Hassan outdoors', alt: 'Amir Hassan seated outdoors on a garden chair' },
  { file: 'amir-hassan-founder-portrait-6', w: 1200, h: 1600, cat: 'founder', title: 'Amir Hassan', alt: 'Amir Hassan seated on the bonnet of a red jeep' },
  { file: 'amir-hassan-enjoying-nature', w: 960, h: 1280, cat: 'founder', title: 'Enjoying nature', alt: 'Amir Hassan standing above a turquoise mountain lake' },
];
