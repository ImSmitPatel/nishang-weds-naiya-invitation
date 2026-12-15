import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import content from './i18n.js';
import { navigate, parseLocation } from './lib/route.js';
import Hero from './components/Hero.jsx';
import Invitation from './components/Invitation.jsx';
import Ceremonies from './components/Ceremonies.jsx';
import WeddingCard from './components/WeddingCard.jsx';
import RsvpSection from './components/RsvpSection.jsx';
import { Footer, MusicToggle } from './components/Chrome.jsx';

export default function App() {
  const [route, setRoute] = useState(() => parseLocation());

  // Normalise odd URLs once (e.g. /fr/amit-patel → /en/amit-patel, /Amit-Patel → /en/amit-patel)
  useEffect(() => {
    const r = parseLocation();
    const current = r.mode === 'hash' ? window.location.hash.replace(/^#!?/, '') : window.location.pathname;
    const isRoot = r.mode === 'path' && (current === '/' || current === '' || /\/index\.html$/.test(current));
    if (!isRoot && decodeURIComponent(current.replace(/\/+$/, '')) !== decodeURIComponent(r.canonical)) {
      navigate(r.lang, r.slug, r.mode, true);
    }
    const onPop = () => setRoute(parseLocation());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const t = content[route.lang];

  // Page language, fonts and personalised title
  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle(route.guestName);
  }, [t, route.guestName]);

  return (
    <MotionConfig reducedMotion="user">
      {/* No language switch: each guest gets a link in their own language (/en/… or /gu/…). */}
      <MusicToggle t={t} />
      <main className="overflow-x-clip">
        <Hero t={t} />
        <Invitation t={t} lang={route.lang} guestName={route.guestName} />
        <WeddingCard t={t} />
        <Ceremonies t={t} />
        <RsvpSection t={t} lang={route.lang} guestName={route.guestName} />
      </main>
      <Footer t={t} />
    </MotionConfig>
  );
}
