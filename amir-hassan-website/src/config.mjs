// ─────────────────────────────────────────────────────────────
// SITE CONFIGURATION — the only file you normally need to edit.
// Empty strings are skipped everywhere (no placeholder URLs are
// ever written into the HTML or the JSON-LD schema).
// ─────────────────────────────────────────────────────────────
export default {
  // Final production domain, no trailing slash. HTTPS only.
  // The SEO pack suggests amirhassan.com or amirhassan.pk — confirm before launch.
  domain: 'https://amirhassan.com',

  name: 'Amir Hassan',
  locale: 'en_PK',
  language: 'en',
  location: 'Gilgit-Baltistan, Pakistan',

  // Positioning line from the SEO pack — used across the site.
  positioning:
    'Amir Hassan is a Pakistani entrepreneur from Gilgit-Baltistan and the Founder and CEO of Frizendo, Founder of Mehakaura, and CEO of Amir Construction Group.',
  tagline: 'Building Businesses. Creating Opportunities. Thinking Beyond Limits.',

  // Contact. The form posts to formEndpoint (e.g. a Formspree / Basin / Getform URL).
  // If no endpoint is set, the form falls back to opening an email to `email`.
  email: '',
  formEndpoint: '',
  whatsapp: '', // international format digits only, e.g. 923001234567 (optional)

  // Official profiles — used in the footer, contact page and Person schema `sameAs`.
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
    x: '',
    youtube: '',
    medium: '',
    crunchbase: '',
  },

  // Official websites of each venture, if they have their own (optional).
  ventureSites: {
    frizendo: '',
    mehakaura: '',
    acg: '',
  },

  // Analytics & Search Console (optional; nothing is injected when empty).
  gaMeasurementId: '', // e.g. G-XXXXXXXXXX
  googleSiteVerification: '', // content value of the google-site-verification meta tag
};
