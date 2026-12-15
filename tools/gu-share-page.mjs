// Post-build: WhatsApp and other link previews don't run JavaScript, so /gu links need their own
// HTML entry with the Gujarati preview image. Copies dist/index.html to dist/gu.html with Gujarati
// title, description, og:image and og:url; vercel.json / netlify.toml route /gu and /gu/* to it.
import { readFileSync, writeFileSync } from 'node:fs';

const src = new URL('../dist/index.html', import.meta.url);
const out = new URL('../dist/gu.html', import.meta.url);
const html = readFileSync(src, 'utf8');

const TITLE = 'નિશાંગ - નૈયા શુભ લગ્ન · ૧૧ ફેબ્રુઆરી ૨૦૨૭';
const DESC =
  'આનંદ સાથે આપને નિશાંગ અને નૈયાના શુભ લગ્ન પ્રસંગે પધારવા સ્નેહભર્યું આમંત્રણ. આપનું વ્યક્તિગત આમંત્રણ ખોલવા ટેપ કરો.';

const gu = html
  .replace('<html lang="en">', '<html lang="gu">')
  .replace(/<title>[^<]*<\/title>/, `<title>${TITLE}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${DESC}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${TITLE}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${DESC}"`)
  .replace(/\/og-image\.jpg(\?v=\d+)?"/, '/og-image-gu.jpg?v=2"')
  .replace(/(<meta property="og:url" content="[^"]*?)\/"/, '$1/gu/"');

if (gu === html || !gu.includes('og-image-gu.jpg')) {
  console.error('gu-share-page: could not find the og:image tag in dist/index.html');
  process.exit(1);
}
writeFileSync(out, gu);
console.log('gu-share-page: wrote dist/gu.html');
