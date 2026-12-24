import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import config from '../config.js';
import { Reveal, SectionTitle, Button, Icon } from './ui.jsx';
import { Corners, Divider, Mandala } from './Ornaments.jsx';
import { toGuDigits } from '../i18n.js';
import { directionsUrl, mapEmbedUrl, openMapsUrl, whatsappUrl } from '../lib/links.js';

const TARGET = Date.parse(config.weddingDateTime); // absolute instant (IST offset in the string)

function remaining(now) {
  const diff = Math.max(0, TARGET - now);
  return {
    done: TARGET - now <= 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useCountdown() {
  const [state, setState] = useState(() => remaining(Date.now()));
  useEffect(() => {
    if (state.done) return undefined;
    const id = setInterval(() => setState(remaining(Date.now())), 1000);
    return () => clearInterval(id);
  }, [state.done]);
  return state;
}

const ease = [0.22, 1, 0.36, 1];

/** One digit that flips over (3D) when it changes; unchanged digits stay still. */
function FlipDigit({ char }) {
  return (
    <span className="relative inline-block w-[0.6em] h-[1.2em] overflow-hidden [perspective:300px]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={char}
          className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]"
          initial={{ rotateX: -90, y: '-35%', opacity: 0 }}
          animate={{ rotateX: 0, y: '0%', opacity: 1 }}
          exit={{ rotateX: 90, y: '35%', opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * A round gold dial. `fraction` (0..1) drives the ring that drains as time passes;
 * without it (days) the ring is a slowly turning dashed circle.
 */
function Dial({ text, label, fraction, pulseKey, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 24, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease }}
    >
      <div className="relative w-full max-w-[9.5rem] aspect-square">
        <div className="absolute inset-[9%] rounded-full bg-burgundy-dark/70 border border-gold/25 shadow-[inset_0_2px_14px_rgba(0,0,0,.35)]" />
        {pulseKey !== undefined && (
          <span key={pulseKey} className="dial-ping absolute inset-[9%] rounded-full border border-gold-light/70" aria-hidden="true" />
        )}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#B69A65" strokeOpacity=".2" strokeWidth="2.2" />
          {fraction === undefined ? (
            <circle className="dial-spin" cx="50" cy="50" r="46" fill="none" stroke="#D9C49A" strokeWidth="2.2" strokeDasharray="1.5 5.5" strokeLinecap="round" />
          ) : (
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#D9C49A"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: inView ? Math.max(fraction, 0.001) : 0 }}
              transition={{ duration: 0.9, ease: 'easeOut', delay: inView ? 0 : index * 0.12 }}
            />
          )}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-heading text-[1.9rem] sm:text-5xl font-semibold text-beige tabular-nums leading-none">
          {[...text].map((ch, i) => (
            <FlipDigit key={`${text.length}-${i}`} char={ch} />
          ))}
        </div>
      </div>
      <span className="block font-heading uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[0.65rem] sm:text-xs text-gold-light mt-2 sm:mt-3">
        {label}
      </span>
    </motion.div>
  );
}

function Countdown({ t, lang, c }) {
  const fmt = (n) => {
    const s = String(n).padStart(2, '0');
    return lang === 'gu' ? toGuDigits(s) : s;
  };

  if (c.done) {
    return (
      <Reveal className="text-center">
        <p className="font-script text-5xl sm:text-7xl text-gold-light">{t.rsvp.celebrationTitle}</p>
        <p className="font-body text-lg sm:text-xl text-beige/90 mt-4 max-w-xl mx-auto">{t.rsvp.celebrationText}</p>
      </Reveal>
    );
  }

  const dials = [
    { u: 'days' },
    { u: 'hours', fraction: c.hours / 24 },
    { u: 'minutes', fraction: c.minutes / 60 },
    { u: 'seconds', fraction: c.seconds / 60, pulse: true },
  ];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-6 max-w-2xl mx-auto" role="timer" aria-live="off">
      {dials.map((d, i) => (
        <Dial
          key={d.u}
          index={i}
          text={fmt(c[d.u])}
          label={t.rsvp.units[d.u]}
          fraction={d.fraction}
          pulseKey={d.pulse ? c.seconds : undefined}
        />
      ))}
    </div>
  );
}

/** Resolves to the PDF path only if it really exists (SPA hosts answer missing files with index.html). */
function useInvitationPdf(lang) {
  const src = config.invitationPdf?.[lang];
  const [ok, setOk] = useState(null);
  useEffect(() => {
    if (!src) return undefined;
    let alive = true;
    const ctrl = new AbortController();
    // GET (some servers mis-answer HEAD), cancelled as soon as the headers arrive.
    fetch(src, { signal: ctrl.signal })
      .then((res) => {
        const isPdf = res.ok && (res.headers.get('content-type') || '').includes('pdf');
        ctrl.abort();
        if (alive) setOk(isPdf ? src : null);
      })
      .catch(() => alive && setOk(null));
    return () => {
      alive = false;
      ctrl.abort();
    };
  }, [src]);
  return ok;
}

export default function RsvpSection({ t, lang, guestName }) {
  const r = t.rsvp;
  const waHref = whatsappUrl(r.whatsappMessage(guestName));
  const c = useCountdown();
  const pdf = useInvitationPdf(lang);

  return (
    <section id="rsvp">
      {/* Countdown + RSVP on burgundy */}
      <div className="relative overflow-hidden bg-burgundy bg-royal text-beige px-5 py-20 sm:py-28">
        <Mandala className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[46rem] h-[46rem] text-gold/[0.08] animate-spin-slow" />
        <div className="absolute inset-3 sm:inset-5 border border-gold/30 pointer-events-none" />
        <Corners className="text-gold/70" inset="m-4 sm:m-6" />

        <div className="relative max-w-4xl mx-auto">
          {!c.done && <SectionTitle title={r.countdownTitle} tone="light" />}
          <Countdown t={t} lang={lang} c={c} />

          {!c.done && (
          <Reveal className="text-center mt-16 sm:mt-20">
            <h3 className="font-heading text-2xl sm:text-4xl font-semibold">{r.rsvpTitle}</h3>
            <p className="font-body text-base sm:text-lg text-beige/80 mt-3 max-w-md mx-auto">{r.rsvpText}</p>
            <motion.div className="mt-8 inline-block" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Button href={waHref} variant="gold" icon={Icon.whatsapp} className="px-8 py-4 text-lg sm:text-xl">
                {r.rsvpButton}
              </Button>
            </motion.div>
          </Reveal>
          )}

          {pdf && (
            <Reveal className="text-center mt-6">
              <Button
                href={pdf}
                download={pdf.split('/').pop()}
                target="_self"
                variant="ghostLight"
                icon={Icon.download}
              >
                {r.downloadInvitation}
              </Button>
            </Reveal>
          )}
        </div>
      </div>

      {/* Location on beige */}
      <div className="bg-beige px-5 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto">
          <SectionTitle title={r.locationTitle} />
          <Reveal>
            <div className="bg-ivory rounded-[1.75rem] border border-gold/50 shadow-card p-3 sm:p-4">
              <div className="rounded-2xl overflow-hidden border border-gold/30 aspect-[4/3] sm:aspect-[16/8] bg-beige">
                <iframe
                  title={r.mapTitle}
                  src={mapEmbedUrl()}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="text-center px-4 pt-7 pb-5">
                <p className="font-heading text-2xl sm:text-3xl font-semibold text-burgundy">{r.venueName}</p>
                <p className="font-body text-lg text-brown/80 mt-1">{r.venueAddress}</p>
                <Divider className="text-gold mt-4" width="w-40" />
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button href={directionsUrl()} icon={Icon.route}>
                    {r.directions}
                  </Button>
                  <Button href={openMapsUrl()} variant="outline" icon={Icon.external}>
                    {r.openMaps}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
