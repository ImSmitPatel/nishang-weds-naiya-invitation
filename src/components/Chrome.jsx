import { useEffect, useRef, useState } from 'react';
import config from '../config.js';
import content from '../i18n.js';
import { LANGS, buildHref } from '../lib/route.js';
import { Divider } from './Ornaments.jsx';

/** Fixed top-right "EN | ગુજરાતી" switch. Keeps the guest slug. */
export function LanguageSwitch({ lang, slug, mode, onSwitch }) {
  return (
    <nav
      aria-label="Language"
      className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 flex items-center rounded-full bg-ivory/95 backdrop-blur shadow-card ring-1 ring-gold/60 p-1 text-sm"
    >
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="text-gold px-0.5" aria-hidden="true">|</span>}
          <a
            href={buildHref(l, slug, mode)}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? 'true' : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (l !== lang) onSwitch(l);
            }}
            className={`rounded-full px-3.5 py-1.5 transition-colors ${
              l === lang ? 'bg-burgundy text-ivory' : 'text-burgundy hover:bg-beige'
            } ${l === 'gu' ? "font-['Noto_Serif_Gujarati',serif]" : "font-['Cormorant_Garamond',serif] font-semibold tracking-wider"}`}
          >
            {content[l].switchLabel}
          </a>
        </span>
      ))}
    </nav>
  );
}

/**
 * Music toggle, only rendered when the music file exists.
 * Music is on by default. Browsers only allow sound after a real interaction, so we keep trying on
 * every touch, tap, key press and scroll until one of them is accepted (on phones that is usually
 * the end of the first swipe or tap). Muting is remembered for the visit and never overridden.
 * The quiet level is baked into the mp3 itself, because iPhones ignore the volume setting.
 */
const MUSIC_VOLUME = 1;

export function MusicToggle({ t }) {
  const audioRef = useRef(null);
  const mutedByGuest = useRef(false);
  const btnRef = useRef(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!config.musicSrc) return undefined;
    const a = new Audio();
    a.preload = 'auto';
    a.loop = true;
    a.volume = MUSIC_VOLUME;
    a.setAttribute('playsinline', '');
    const ok = () => setAvailable(true);
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    a.addEventListener('loadedmetadata', ok);
    a.addEventListener('pause', onPause);
    a.addEventListener('play', onPlay);
    a.src = config.musicSrc;
    audioRef.current = a;

    // keep listening until a play attempt succeeds; the toggle handles its own taps
    const docEvents = ['touchend', 'pointerup', 'click', 'keydown', 'touchstart', 'pointerdown'];
    let done = false;
    const stop = () => {
      done = true;
      docEvents.forEach((e) => document.removeEventListener(e, attempt, true));
      window.removeEventListener('scroll', attempt);
    };
    function attempt(e) {
      if (done) return;
      if (e && btnRef.current && btnRef.current.contains(e.target)) return;
      if (mutedByGuest.current) return stop();
      if (!a.paused) return stop();
      a.play().then(stop, () => {});
    }
    docEvents.forEach((e) => document.addEventListener(e, attempt, true));
    window.addEventListener('scroll', attempt, { passive: true });
    attempt(); // works straight away where autoplay is allowed

    return () => {
      stop();
      a.pause();
      a.removeEventListener('loadedmetadata', ok);
      a.removeEventListener('pause', onPause);
      a.removeEventListener('play', onPlay);
    };
  }, []);

  if (!available) return null;
  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      mutedByGuest.current = false;
      a.play().catch(() => {});
    } else {
      mutedByGuest.current = true;
      a.pause();
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? t.music.pause : t.music.play}
      title={playing ? t.music.pause : t.music.play}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 rounded-full bg-burgundy text-gold-light ring-1 ring-gold shadow-card flex items-center justify-center hover:bg-burgundy-light transition-colors"
    >
      {playing ? (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="m16 9 6 6M22 9l-6 6" />
        </svg>
      )}
    </button>
  );
}

export function Footer({ t }) {
  return (
    <footer className="bg-burgundy-dark text-beige text-center px-6 py-14">
      <img
        src="/logo-line-light.png"
        alt="Nishang weds Naiya"
        className="block mx-auto w-[85%] max-w-[26rem] h-auto"
        loading="lazy"
        decoding="async"
      />
      <Divider className="text-gold/80 mt-3" width="w-44" />
      <p className="font-heading text-base sm:text-lg mt-4 text-beige/85">{t.footer.line}</p>
      <p className="font-heading tracking-[0.2em] text-sm text-gold mt-2">{t.hero.date}</p>
      <p className="font-body text-sm text-gold-light/80 mt-6">{t.footer.hashtag}</p>
    </footer>
  );
}
