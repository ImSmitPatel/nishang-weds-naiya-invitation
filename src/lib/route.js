import config from '../config.js';

export const LANGS = ['en', 'gu'];
const MAX_NAME_LENGTH = 60;

/** Words that stay lower-case inside a name (except as the first word). */
const LOWER_WORDS = new Set(['of', 'the', 'ji']);
/** Tokens that are rewritten for display. */
const TOKEN_MAP = { and: '&', n: '&', fam: 'Family', family: 'Family' };

function safeDecode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/**
 * Turn a URL slug into a display name.
 *   "amit-patel"            → "Amit Patel"
 *   "amit-patel-and-family" → "Amit Patel & Family"
 *   "dr.-mehta"             → "Dr. Mehta"
 *   "અમિત-પટેલ"              → "અમિત પટેલ"  (Gujarati-script slugs work too)
 * Returns null for empty / invalid input.
 */
export function slugToName(slug) {
  if (!slug) return null;
  let text = safeDecode(String(slug))
    .replace(/[-_+]+/g, ' ')
    // keep letters (any script), combining marks (Gujarati matras), digits, and a few name characters
    .replace(/[^\p{L}\p{M}\p{N} .'&]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text || !/[\p{L}]/u.test(text)) return null;
  if (text.length > MAX_NAME_LENGTH) text = text.slice(0, MAX_NAME_LENGTH).replace(/\s\S*$/, '');

  return text
    .split(' ')
    .map((word, i) => {
      const lower = word.toLowerCase();
      if (TOKEN_MAP[lower] && i > 0) return TOKEN_MAP[lower];
      if (i > 0 && LOWER_WORDS.has(lower)) return lower;
      // Keep deliberate capitals like "VP" short initials; otherwise title-case
      if (/^[A-Z]{2,3}$/.test(word)) return word;
      return lower.charAt(0).toLocaleUpperCase() + lower.slice(1);
    })
    .join(' ');
}

/** Guest name → URL slug (mirror of tools/generate-links.mjs). */
export function nameToSlug(name) {
  return String(name || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

function segmentsFromLocation(loc = window.location) {
  const hash = loc.hash.replace(/^#!?/, '');
  if (hash.startsWith('/')) {
    return { segs: hash.split('/').filter(Boolean), mode: 'hash' };
  }
  return { segs: loc.pathname.split('/').filter(Boolean), mode: 'path' };
}

/**
 * Parse the current URL into { lang, slug, guestName, canonical, mode }.
 * - /en/amit-patel → en, Amit Patel
 * - /gu            → gu, generic invitation
 * - /              → default language, generic invitation
 * - /fr/amit-patel → invalid language → default language, keep guest
 * - /amit-patel    → missing language → default language, guest kept
 */
export function parseLocation(loc = window.location) {
  const { segs, mode } = segmentsFromLocation(loc);
  const usedMode = mode === 'hash' ? 'hash' : config.routing;
  let lang = config.defaultLanguage;
  let slug = '';

  if (segs.length && segs[0].toLowerCase() === 'index.html') segs.shift();

  if (segs.length) {
    const first = segs[0].toLowerCase();
    if (LANGS.includes(first)) {
      lang = first;
      slug = segs[1] || '';
    } else if (/^[a-z]{2}$/.test(first)) {
      // unknown 2-letter language code like /fr/… → fall back, keep the guest
      slug = segs[1] || '';
    } else {
      // no language segment: /amit-patel
      slug = segs[0];
    }
  }

  // Optional duplicate marker from the link generator: "amit-patel--2" → same name, unique URL
  const dupMatch = /--(\d{1,3})$/.exec(slug);
  const suffix = dupMatch ? `--${dupMatch[1]}` : '';
  if (dupMatch) slug = slug.slice(0, -dupMatch[0].length);

  const rough = slugToName(slug);
  const base = rough ? nameToSlug(rough) : '';
  const cleanSlug = base ? base + suffix : '';
  const guestName = slugToName(base); // derive from the canonical slug so a refresh shows the same name
  return { lang, slug: cleanSlug, guestName, mode: usedMode, canonical: buildPath(lang, cleanSlug) };
}

export function buildPath(lang, slug) {
  return `/${lang}${slug ? `/${slug}` : ''}`;
}

/** Build the href used by the language switcher. */
export function buildHref(lang, slug, mode = config.routing) {
  const p = buildPath(lang, slug);
  return mode === 'hash' ? `#${p}` : p;
}

/** Replace/push the browser URL without a reload. */
export function navigate(lang, slug, mode, replace = false) {
  const href = buildHref(lang, slug, mode);
  const method = replace ? 'replaceState' : 'pushState';
  try {
    if (mode === 'hash') {
      window.history[method](null, '', `${window.location.pathname}${window.location.search}${href}`);
    } else {
      window.history[method](null, '', href + window.location.search);
    }
  } catch {
    /* sandboxed iframes may refuse history changes — the UI still updates */
  }
}
