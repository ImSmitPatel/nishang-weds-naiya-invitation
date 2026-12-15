# Nishang & Naiya — Bilingual Wedding Invitation Website

A frontend-only invitation site (English + Gujarati) with URL-based guest personalisation,
a WhatsApp RSVP button, a live IST countdown and a Google Maps location card.
There is no backend or database, and you do not need any paid service.

```
domain.com/en/amit-patel   →  English  · "Dear Amit Patel"
domain.com/gu/amit-patel   →  Gujarati · "સ્નેહીશ્રી Amit Patel"
domain.com/                →  English  · "Dear Family & Friends"
```

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · self-hosted fonts (`@fontsource`)

---

## 1. Before you deploy (checklist)

| # | What | Where |
|---|------|-------|
| 1 | **Logo.** Already set: `public/logo-light.png` (cream, for burgundy) and `public/logo-dark.png` (burgundy, for ivory), made from `docs/logo-original.png` with the background removed. To change it, replace those files or edit `logoSrc`. | `src/config.js` |
| 2 | **Confirm the RSVP WhatsApp number.** Use digits only, with the country code, e.g. `918080799199`. | `src/config.js → whatsappNumber` |
| 3 | **Confirm the venue.** Set `lat`/`lng` for an exact pin, or adjust `mapsQuery`. | `src/config.js → venue` |
| 4 | **Proof-read the Gujarati text** against the printed Gujarati card. Every word lives in one file. | `src/i18n.js` |
| 5 | Ceremonies show Shree Ganesh and Sangeet (Tue) and Mamera Pujan and Varyatra (Wed); the meal events were removed on request. To add one, add it to `days[].events` in both languages with an `icon` of `ganesh`, `sangeet`, `kalash` or `dhol`. | `src/i18n.js` |
| 6 | Set the real domain. It is used for the WhatsApp preview image and the generated links. | `.env → VITE_SITE_URL` |
| 7 | Background music lives at `public/music/rajasthani-instrumental.mp3` (path set by `musicSrc` in `src/config.js`). It is on by default and starts on the guest's first touch; the mute button appears automatically. Keep the file itself quiet, because iPhones ignore the volume setting. | `public/music/` |
| 8 | Add the guest invitation PDFs as `public/invitations/nishang-naiya-invitation-en.pdf` and `…-gu.pdf`. Each language's **Download Invitation** button appears only once its file exists. | `public/invitations/` |
| 9 | *(Optional)* Regenerate `public/og-image.jpg` (1200×630) once the real logo is in place. This is the WhatsApp link preview. | `public/` |

## 2. Run locally

```bash
npm install
npm run dev          # http://localhost:5173/en/amit-patel
npm run build        # production build → dist/
npm run preview      # serve dist/ with SPA fallback → http://localhost:4173/gu/amit-patel
```

Requires Node 18 or newer.

## 3. Deploy (free static hosting)

Every route such as `/en/amit-patel` must return `index.html`. The rewrite rules for this are **already included** in the repository:

| Host | File | Steps |
|------|------|-------|
| **Vercel** (recommended) | `vercel.json` | Import the repo at vercel.com → Framework: *Vite* → Deploy. |
| **Netlify** | `netlify.toml` + `public/_redirects` | "Add new site" → import repo (build `npm run build`, publish `dist`). Alternatively, drag the `dist/` folder onto app.netlify.com/drop. |
| **Cloudflare Pages** | `public/_redirects` | Build command `npm run build`, output `dist`. |
| **Apache / cPanel** | `public/.htaccess` | Upload the *contents* of `dist/` to `public_html/`. |
| **GitHub Pages / any host without rewrites** | none | Build with hash routing instead: `VITE_ROUTING=hash npm run build`. Links then look like `domain.com/#/en/amit-patel`, and they work with zero server config. Generate them with `--routing hash` (see below). |

After deploying, test these URLs: open `/en/amit-patel` directly, **refresh it**, switch to ગુજરાતી, and refresh again.

Custom domain: add it in the host's dashboard and point DNS as instructed (Vercel/Netlify issue HTTPS automatically).

## 4. Generate personalised links from the Excel guest list

```bash
npm run links -- guests.xlsx
npm run links -- guests.xlsx --base https://nishangwedsnaiya.com --out output/links.xlsx
```

**Input** (.xlsx or .csv, first sheet, header row; column order doesn't matter):

| Guest Name | Mobile Number | Language |
|---|---|---|
| Amit Patel & Family | 9876543210 | English |
| Naresh Patel | 9876543211 | Gujarati |

**Output** (a new .xlsx): Guest Name · Mobile · Language · Slug · English URL · Gujarati URL · Preferred URL · **Send on WhatsApp** · Note

- **Send on WhatsApp** is a one-tap link. It opens a chat with the guest's number, with an invitation message and their personal link already typed in their preferred language. You only press Send.
- 10-digit Indian numbers get `91` added automatically. Use `--country` to change this.
- **Duplicate names** get unique links (`amit-patel`, `amit-patel--2`). The site ignores the `--2` marker, so both guests still see "Dear Amit Patel". Duplicates are flagged in the *Note* column.
- `&` becomes `and` in the slug and shows as `&` on the site. Gujarati-script names are fine too (`અમિત પટેલ`).
- The website **doesn't need** the guest list. Any name typed into a URL works.

A sample input file is at `tools/sample/guest-list-sample.xlsx`.

| Option | Default | Meaning |
|---|---|---|
| `--base` | `VITE_SITE_URL` from `.env` | Site address used in links |
| `--out` | `output/invitation-links-<date>.xlsx` | Output file |
| `--sheet` | first sheet | Sheet name to read |
| `--country` | `91` | Country code added to 10-digit numbers |
| `--routing` | `path` | `hash` makes `/#/en/…` links |

## 5. How it works

### URL parsing (`src/lib/route.js`)

1. The first segment is the language (`en` / `gu`).
2. The second segment is the guest slug. Hyphens become spaces and each word is title-cased (`amit-patel-and-family` → *Amit Patel & Family*).
3. Unsafe characters are stripped and the name is capped at 60 characters.

The parser falls back gracefully on unusual URLs:

| URL | Result |
|---|---|
| `/` or `/en` | Generic "Dear Family & Friends" |
| `/fr/amit-patel` | Redirects to `/en/amit-patel` |
| `/amit-patel` | Redirects to `/en/amit-patel` |
| `/en/---` | Generic invitation |

The language switcher uses `history.pushState`, so it keeps the guest slug and the scroll position. Back/forward work as expected.

### Countdown

The target is `2027-02-11T18:00:00+05:30`. It is an absolute moment in time, so it is correct for guests in any timezone. After 6 PM IST on the wedding day, the countdown is replaced by a celebration message and the RSVP block is hidden.

### WhatsApp RSVP

The button uses `https://wa.me/<number>?text=<encoded message>`. On phones this opens the WhatsApp app; on computers it opens WhatsApp Web or Desktop. The message includes the guest's name, and the guest presses Send themselves.

### Maps

The map uses a keyless Google Maps embed, so no API key or billing is needed. The **Get Directions** button uses `maps/dir/?api=1`, and the **Open in Google Maps** button uses `maps/search/?api=1`.

### Privacy

`robots.txt` and a `noindex` meta tag keep the invitation out of search engines.

### Sharing preview

The WhatsApp/Facebook preview uses `og-image.jpg` and is the same for every guest, because link crawlers don't run JavaScript. The personalised title appears in the browser tab.

## 6. Project structure

```
src/
  config.js            ← number, venue, logo, music, date (edit me)
  i18n.js              ← all English + Gujarati text (edit me)
  App.jsx              ← routing state, page title, language
  lib/route.js         ← URL ↔ guest/language
  lib/links.js         ← WhatsApp & Google Maps URLs
  components/
    Hero.jsx           ← Section 1
    Invitation.jsx     ← Section 2 (personalised greeting, hosts, address, wishes)
    Ceremonies.jsx     ← Section 3 (two day cards, vertical timelines)
    WeddingCard.jsx    ← Section 4 (printed-card style)
    RsvpSection.jsx    ← Section 5 (countdown, RSVP, map)
    Chrome.jsx         ← language switch, music toggle, footer
    Ornaments.jsx      ← SVG motifs (corners, mandala, toran, kalash, divider)
    Logo.jsx           ← supplied logo or typographic placeholder
tools/generate-links.mjs  ← Excel → personalised URLs
public/                ← favicon, logos, og-image, rewrites, robots.txt, music/
public/hero/           ← hero artwork: frame.webp (jharokha, arch cut out) + couple.webp; originals in docs/
```

## 7. Maintenance

- **Text change:** edit `src/i18n.js` and push. Vercel/Netlify redeploy automatically in about a minute.
- **New guests:** add them to the Excel file, rerun `npm run links`, and send the links. No redeploy is needed.
- **Venue or number change:** edit `src/config.js` and push.
- **After the wedding:** the site switches to the celebration message by itself. Leave it up as a keepsake.
