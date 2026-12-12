#!/usr/bin/env node
/**
 * Guest list → personalised invitation links
 * ------------------------------------------
 * Usage:
 *   npm run links -- guests.xlsx
 *   npm run links -- guests.xlsx --base https://your-domain.com --out output/invitation-links.xlsx
 *
 * Input: .xlsx or .csv with a header row. Recognised columns (any order, case-insensitive):
 *   Guest Name | Name                       (required)
 *   Mobile Number | Mobile | Phone | WhatsApp (optional)
 *   Language                                 (optional: English / Gujarati / en / gu / ગુજરાતી)
 *
 * Output: a new .xlsx with English URL, Gujarati URL, preferred-language URL and a
 * one-tap "WhatsApp invite" link per guest that opens a chat with the guest's number
 * and a prefilled message containing their personal link.
 *
 * Duplicates: if two rows produce the same slug, later rows get "--2", "--3"…
 * The website ignores that marker, so the name still shows correctly, but each
 * guest gets a unique link. Duplicates are also flagged in the "Note" column.
 */
import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';

// ── args ──────────────────────────────────────────────────────
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const input = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (!input) {
  console.error('Usage: npm run links -- <guests.xlsx|guests.csv> [--base https://domain.com] [--out file.xlsx] [--sheet "Sheet1"] [--country 91]');
  process.exit(1);
}

function readEnvSiteUrl() {
  try {
    const env = fs.readFileSync(new URL('../.env', import.meta.url), 'utf8');
    const m = env.match(/^VITE_SITE_URL=(.+)$/m);
    return m ? m[1].trim() : null;
  } catch {
    return null;
  }
}
const BASE = String(opt('base', readEnvSiteUrl() || 'https://your-domain.com')).replace(/\/+$/, '');
const OUT = opt('out', path.join('output', `invitation-links-${new Date().toISOString().slice(0, 10)}.xlsx`));
const COUNTRY = opt('country', '91');
const ROUTING = opt('routing', 'path'); // 'hash' → https://domain.com/#/en/amit-patel

// ── helpers (slug logic mirrors src/lib/route.js) ─────────────
export function nameToSlug(name) {
  return String(name || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

const cellText = (v) => {
  if (v == null) return '';
  if (typeof v === 'object') {
    if (v.richText) return v.richText.map((r) => r.text).join('');
    if (v.text) return String(v.text);
    if (v.result != null) return String(v.result);
    if (v.hyperlink) return String(v.hyperlink);
  }
  return String(v);
};

function parseLang(v) {
  const s = cellText(v).trim().toLowerCase();
  if (!s) return '';
  if (s.startsWith('gu') || s.includes('ગુજ')) return 'gu';
  if (s.startsWith('en')) return 'en';
  return '';
}

function normaliseMobile(v) {
  let d = cellText(v).replace(/\.0+$/, '').replace(/\D/g, '');
  if (!d) return '';
  d = d.replace(/^0+/, '');
  if (d.length === 10) d = COUNTRY + d; // Indian 10-digit number → add 91
  return d.length >= 11 && d.length <= 15 ? d : '';
}

const link = (lang, slug) => {
  const s = encodeURIComponent(slug); // keeps Gujarati-script slugs clickable inside WhatsApp
  return ROUTING === "hash" ? `${BASE}/#/${lang}/${s}` : `${BASE}/${lang}/${s}`;
};

const inviteText = {
  en: (name, url) =>
    `Dear ${name},\n\nWith great joy, we invite you to the wedding celebrations of Nishang & Naiya on Thursday, 11 February 2027.\n\nPlease open your personal invitation:\n${url}`,
  gu: (name, url) =>
    `સ્નેહીશ્રી ${name},\n\nચિ. નિશાંગ અને ચિ. નૈયાના શુભ લગ્ન પ્રસંગે, ગુરુવાર, તા. ૧૧ ફેબ્રુઆરી ૨૦૨૭ના રોજ આપને સહર્ષ આમંત્રણ છે.\n\nઆપનું આમંત્રણ અહીં જુઓ:\n${url}`,
};

// ── read ──────────────────────────────────────────────────────
const wbIn = new ExcelJS.Workbook();
const ext = path.extname(input).toLowerCase();
let ws;
if (ext === '.csv') {
  ws = await wbIn.csv.readFile(input);
} else {
  await wbIn.xlsx.readFile(input);
  const sheetName = opt('sheet', null);
  ws = sheetName ? wbIn.getWorksheet(sheetName) : wbIn.worksheets[0];
}
if (!ws) {
  console.error('Could not find a worksheet in', input);
  process.exit(1);
}

// find header row (first row with a "name" column within the first 10 rows)
let headerRow = 0;
const col = {};
for (let r = 1; r <= Math.min(10, ws.rowCount); r++) {
  const row = ws.getRow(r);
  row.eachCell((cell, c) => {
    const h = cellText(cell.value).trim().toLowerCase();
    if (!col.name && /(guest\s*)?name|નામ/.test(h)) col.name = c;
    else if (!col.mobile && /mobile|phone|whats|contact|number|મોબાઇલ/.test(h)) col.mobile = c;
    else if (!col.lang && /lang|ભાષા/.test(h)) col.lang = c;
  });
  if (col.name) {
    headerRow = r;
    break;
  }
}
if (!col.name) {
  console.error('No "Guest Name" column found. Add a header row with a "Guest Name" column.');
  process.exit(1);
}

const guests = [];
for (let r = headerRow + 1; r <= ws.rowCount; r++) {
  const row = ws.getRow(r);
  const name = cellText(row.getCell(col.name).value).replace(/\s+/g, ' ').trim();
  if (!name) continue;
  guests.push({
    row: r,
    name,
    mobileRaw: col.mobile ? cellText(row.getCell(col.mobile).value).trim() : '',
    langRaw: col.lang ? cellText(row.getCell(col.lang).value).trim() : '',
  });
}

// ── build ─────────────────────────────────────────────────────
const seen = new Map(); // slug → { count, firstRow }
const results = guests.map((g) => {
  const notes = [];
  let slug = nameToSlug(g.name);
  if (!slug) {
    notes.push('Name has no usable letters — generic link used');
  } else if (seen.has(slug)) {
    const s = seen.get(slug);
    s.count += 1;
    notes.push(`Duplicate name (same as row ${s.firstRow}) — unique link created`);
    slug = `${slug}--${s.count}`;
  } else {
    seen.set(slug, { count: 1, firstRow: g.row });
  }
  const lang = parseLang(g.langRaw) || 'en';
  if (g.langRaw && !parseLang(g.langRaw)) notes.push(`Unknown language "${g.langRaw}" — English used`);
  const mobile = normaliseMobile(g.mobileRaw);
  if (g.mobileRaw && !mobile) notes.push('Mobile number looks invalid');

  const enUrl = slug ? link('en', slug) : `${BASE}/en`;
  const guUrl = slug ? link('gu', slug) : `${BASE}/gu`;
  const preferred = lang === 'gu' ? guUrl : enUrl;
  const wa = mobile ? `https://wa.me/${mobile}?text=${encodeURIComponent(inviteText[lang](g.name, preferred))}` : '';
  return { ...g, slug, lang, mobile, enUrl, guUrl, preferred, wa, note: notes.join('; ') };
});

// ── write ─────────────────────────────────────────────────────
const wb = new ExcelJS.Workbook();
wb.creator = 'Nishang & Naiya invitation link generator';
const out = wb.addWorksheet('Invitation Links', { views: [{ state: 'frozen', ySplit: 1 }] });
out.columns = [
  { header: 'Guest Name', key: 'name', width: 30 },
  { header: 'Mobile Number', key: 'mobile', width: 16 },
  { header: 'Language', key: 'langLabel', width: 11 },
  { header: 'Slug', key: 'slug', width: 26 },
  { header: 'English URL', key: 'enUrl', width: 48 },
  { header: 'Gujarati URL', key: 'guUrl', width: 48 },
  { header: 'Preferred URL', key: 'preferred', width: 48 },
  { header: 'Send on WhatsApp', key: 'wa', width: 20 },
  { header: 'Note', key: 'note', width: 44 },
];
const header = out.getRow(1);
header.font = { bold: true, color: { argb: 'FFFFFDF8' } };
header.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF681D32' } };
header.alignment = { vertical: 'middle' };
header.height = 22;

for (const r of results) {
  const row = out.addRow({
    name: r.name,
    mobile: r.mobile || r.mobileRaw,
    langLabel: r.lang === 'gu' ? 'Gujarati' : 'English',
    slug: r.slug,
    enUrl: { text: r.enUrl, hyperlink: r.enUrl },
    guUrl: { text: r.guUrl, hyperlink: r.guUrl },
    preferred: { text: r.preferred, hyperlink: r.preferred },
    wa: r.wa ? { text: 'Open WhatsApp ↗', hyperlink: r.wa } : '',
    note: r.note,
  });
  ['enUrl', 'guUrl', 'preferred', 'wa'].forEach((k) => {
    row.getCell(k).font = { color: { argb: 'FF681D32' }, underline: true };
  });
  if (r.note) row.getCell('note').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF5EFE3' } };
}
out.autoFilter = { from: 'A1', to: 'I1' };

fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
await wb.xlsx.writeFile(OUT);

const dupes = results.filter((r) => r.note.startsWith('Duplicate')).length;
const flagged = results.filter((r) => r.note).length;
console.log(`✔ ${results.length} guests → ${OUT}`);
console.log(`  Base URL: ${BASE}${ROUTING === 'hash' ? ' (hash links)' : ''}`);
if (dupes) console.log(`  ${dupes} duplicate name(s) given unique links`);
if (flagged) console.log(`  ${flagged} row(s) have a note — check the "Note" column`);
