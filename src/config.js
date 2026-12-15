/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this file before deploying.
 *  Everything a non-developer may need to change lives here.
 * ─────────────────────────────────────────────────────────────
 */
const config = {
  /** Public URL of the deployed site (no trailing slash). Used by the link generator docs & share text. */
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://nishang-weds-naiya.vercel.app', // set VITE_SITE_URL in .env

  /**
   * WhatsApp number that receives RSVPs.
   * International format, digits only: country code + number (no +, spaces or leading 0).
   * ⚠️ CONFIRM BEFORE DEPLOYING. Defaults to Shri Naresh Patel's number from the invitation.
   */
  whatsappNumber: '918080799199',

  /** Wedding start — ISO 8601 with the IST offset so the countdown is correct in every timezone. */
  weddingDateTime: '2027-02-11T18:00:00+05:30',

  /**
   * Logo shown in the hero and on the wedding card (transparent PNGs in /public).
   * `light` is used on burgundy backgrounds, `dark` on beige/ivory. Set to null to show the built-in placeholder.
   */
  logoSrc: { light: '/logo-light.png', dark: '/logo-dark.png' },

  /** "With Best Wishes From" firms, shown as logos (transparent WebP in /public/sponsors). The name is the alt text. */
  sponsors: [
    { name: 'Kalp Group', logo: '/sponsors/kalp.webp' },
    { name: 'Laxmi Shrof', logo: '/sponsors/laxmi-shrof.webp' },
    { name: 'Mionaa Eco Energy', logo: '/sponsors/mionaa.webp' },
  ],

  /**
   * Background music (optional). Put an mp3 in /public/music/ and set the path.
   * The mute/unmute button only appears when the file actually exists. Music is on by default
   * (it starts on the guest's first tap, since browsers block sound before that) and plays quietly.
   */
  musicSrc: '/music/rajasthani-instrumental.mp3',

  /**
   * Wedding venue. ⚠️ CONFIRM BEFORE DEPLOYING.
   * If lat/lng are set they are used for the map pin & directions (most accurate);
   * otherwise mapsQuery (a text search) is used.
   */
  venue: {
    lat: null, // e.g. 24.0287
    lng: null, // e.g. 73.0436
    mapsQuery: 'Jagmer Kampa, Khedbrahma, Sabarkantha, Gujarat',
  },

  /**
   * Routing mode.
   *  'path' → domain.com/en/amit-patel   (needs the hosting rewrite — already configured for Vercel/Netlify/Apache)
   *  'hash' → domain.com/#/en/amit-patel (works on any host with zero configuration)
   * Hash links are always understood, even in 'path' mode.
   */
  routing: import.meta.env.VITE_ROUTING || 'path',

  defaultLanguage: 'en',

  /**
   * "Download Invitation" PDFs, one per language (put the files in /public/invitations/).
   * The button only appears once the file for that language actually exists.
   */
  invitationPdf: {
    en: '/invitations/nishang-naiya-invitation-en.pdf',
    gu: '/invitations/nishang-naiya-invitation-gu.pdf',
  },
};

export default config;
