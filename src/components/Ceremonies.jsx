import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SectionTitle } from './ui.jsx';
import { Divider, Mandala } from './Ornaments.jsx';
import { MameraArt, MandapArt, SangeetArt } from './ceremonyArt.jsx';

const unrollEase = [0.65, 0, 0.35, 1];

/**
 * Ceremony art, all in the site palette (burgundy -> gold -> cream):
 * Ganesh and Varyatra are recoloured images in /public/ceremonies; Sangeet and Mamera are original SVG drawings.
 */
const IMAGES = {
  ganesh: '/ceremonies/ganesh.webp',
  dhol: '/ceremonies/varyatra.webp',
};

function EventIcon({ name }) {
  const art = IMAGES[name];
  return (
    <div className="h-32 sm:h-36 flex items-center justify-center drop-shadow-[0_6px_10px_rgba(58,26,37,.18)]">
      {art && <img src={art} alt="" aria-hidden="true" className="max-h-full w-auto" loading="lazy" decoding="async" />}
      {name === 'sangeet' && <SangeetArt className="h-full w-auto" />}
      {name === 'kalash' && <MameraArt className="h-full w-auto" />}
      {name === 'mandap' && <MandapArt className="h-full w-auto" />}
    </div>
  );
}

/* ---------- the scroll ---------- */

/** Burgundy wooden rod with gold finials, drawn across the full width of the scroll. */
/* Slices of /ceremonies/scroll.webp (640×1031): top roller ends at 69px, bottom roller starts at 965px. */
const TOP = (69 / 1031) * 100;
const BOTTOM = (965 / 1031) * 100;

function CeremonyScroll({ event, index, reduced, order }) {
  const delay = index * 0.25;
  const duration = 1.25;
  const ease = { duration, ease: unrollEase, delay };
  const paper = {
    rolled: { clipPath: `inset(0% 0% ${100 - TOP}% 0%)` },
    open: { clipPath: 'inset(0% 0% 0% 0%)', transition: ease },
  };
  const bottomRod = {
    rolled: { top: `${TOP}%` },
    open: { top: `${BOTTOM}%`, transition: ease },
  };
  const content = {
    rolled: { opacity: 0, y: 8 },
    open: { opacity: 1, y: 0, transition: { duration: 0.7, delay: delay + duration * 0.55 } },
  };

  return (
    <motion.li
      className="relative w-full max-w-[17rem] mx-auto order-[var(--o)] sm:order-none"
      style={{ '--o': order }}
      initial={reduced ? 'open' : 'rolled'}
      whileInView="open"
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className="relative aspect-[640/1031] drop-shadow-[0_10px_14px_rgba(58,26,37,.16)]">
        {/* paper (the full artwork, unrolled top-down) */}
        <motion.img
          variants={paper}
          src="/ceremonies/scroll.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          loading="lazy"
          decoding="async"
        />
        {/* top roller stays put */}
        <img
          src="/ceremonies/scroll-top.webp"
          alt=""
          aria-hidden="true"
          className="absolute left-0 top-0 w-full z-10"
          loading="lazy"
          decoding="async"
        />
        {/* bottom roller travels down as the paper opens */}
        <motion.img
          variants={bottomRod}
          src="/ceremonies/scroll-bottom.webp"
          alt=""
          aria-hidden="true"
          className="absolute left-0 w-full z-10"
          loading="lazy"
          decoding="async"
        />
        <motion.div
          variants={content}
          className="absolute inset-x-[15%] top-[14%] bottom-[14%] flex flex-col items-center justify-center text-center"
        >
          <EventIcon name={event.icon} />
          <h4 className="font-heading text-2xl sm:text-[1.7rem] font-semibold text-burgundy mt-3 leading-snug">{event.name}</h4>
          <Divider className="text-gold mt-1" width="w-24" />
          <p className="font-body text-lg text-brown mt-1 tabular-nums">{event.time}</p>
        </motion.div>
      </div>
    </motion.li>
  );
}

export default function Ceremonies({ t }) {
  const c = t.ceremonies;
  const reduced = useReducedMotion();
  return (
    <section id="ceremonies" className="relative bg-ivory px-5 py-20 sm:py-28 overflow-hidden">
      <Mandala className="absolute -right-48 top-10 w-[30rem] h-[30rem] text-gold/10" />
      <Mandala className="absolute -left-48 bottom-0 w-[26rem] h-[26rem] text-gold/10" />
      <div className="relative max-w-4xl mx-auto">
        <SectionTitle title={c.title} />

        {/* one sub-section per day; events keep the supplied order */}
        <div className="space-y-16 sm:space-y-20">
          {c.days.map((day) => (
            <section key={day.date} aria-label={`${day.weekday}, ${day.date}`}>
              <Reveal className="flex items-center gap-4 sm:gap-6">
                <span className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/70" aria-hidden="true" />
                <header className="text-center">
                  <p className="font-heading uppercase tracking-[0.3em] text-sm text-gold-dark">{day.weekday}</p>
                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-burgundy mt-1">{day.date}</h3>
                </header>
                <span className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/70" aria-hidden="true" />
              </Reveal>

              <ol className={`mt-8 grid gap-10 sm:gap-8 sm:grid-cols-2 ${day.events.length === 3 ? 'lg:grid-cols-3 lg:gap-6' : ''}`}>
                {day.events.map((ev, i) => (
                  <CeremonyScroll key={ev.name} event={ev} index={i} reduced={reduced} order={i * 2} />
                ))}
                {/* Plain lines (no scroll). Mobile: placed in time order after event `after`; desktop: full-width row below. */}
                {day.extras?.map((x) => (
                  <Reveal
                    as="li"
                    key={x.name}
                    className="flex items-center gap-4 sm:gap-6 order-[var(--o)] sm:order-last sm:col-span-full sm:mt-2"
                    style={{ '--o': (x.after ?? day.events.length) * 2 + 1 }}
                  >
                    <span className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/70" aria-hidden="true" />
                    <p className="text-center">
                      <span className="block font-heading text-xl sm:text-2xl font-semibold text-burgundy">{x.name}</span>
                      <span className="block font-body text-lg text-brown tabular-nums mt-1">{x.time}</span>
                    </p>
                    <span className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/70" aria-hidden="true" />
                  </Reveal>
                ))}
              </ol>

            </section>
          ))}
        </div>

      </div>
    </section>
  );
}
