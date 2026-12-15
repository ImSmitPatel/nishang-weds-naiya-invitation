import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Logo from './Logo.jsx';
import { Corners, Divider } from './Ornaments.jsx';
import HangingDiya from './hero/HangingDiya.jsx';
import FallingLeaves from './hero/FallingLeaves.jsx';
import PalaceScene from './hero/PalaceScene.jsx';

const ease = [0.22, 1, 0.36, 1];

/**
 * Pointer-driven tilt in the range -1..1. With no pointer activity for a moment
 * (phones, or a still mouse) it drifts in a slow idle sway so the 3D depth still shows.
 */
function useTilt(disabled) {
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const lastMove = useRef(-Infinity);

  useEffect(() => {
    if (disabled) return undefined;
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      tx.set((e.clientX / window.innerWidth) * 2 - 1);
      ty.set((e.clientY / window.innerHeight) * 2 - 1);
      lastMove.current = performance.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [disabled, tx, ty]);

  useAnimationFrame((t) => {
    if (disabled || performance.now() - lastMove.current < 2500) return;
    tx.set(Math.sin(t / 2600) * 0.55);
    ty.set(Math.sin(t / 3900) * 0.3);
  });

  const spring = { stiffness: 55, damping: 16, mass: 0.9 };
  return [useSpring(tx, spring), useSpring(ty, spring)];
}

export default function Hero({ t }) {
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const [sx, sy] = useTilt(reduced);

  // gentle 3D sway of the whole palace
  const tiltY = useTransform(sx, [-1, 1], [-2.6, 2.6]);
  const tiltX = useTransform(sy, [-1, 1], [1, -1]);
  const monoX = useTransform(sx, [-1, 1], [10, -10]);

  // Scroll story: doors open, we walk through to the couple, then the names and the date.
  const { scrollYProgress: p } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const monoOpacity = useTransform(p, [0.06, 0.2], [1, 0]);
  const monoY = useTransform(p, [0, 0.2], [0, reduced ? 0 : -90]);
  const dimOpacity = useTransform(p, [0.8, 0.88], [0, 1]);
  const logoOpacity = useTransform(p, [0.81, 0.89], [0, 1]);
  const logoScale = useTransform(p, [0.81, 0.92], reduced ? [1, 1] : [2, 1]);
  const dateOpacity = useTransform(p, [0.89, 0.95], [0, 1]);
  const dateY = useTransform(p, [0.89, 0.95], [18, 0]);
  const hintOpacity = useTransform(p, [0, 0.05, 0.12], [1, 1, 0]);

  // tapping "open" plays the whole journey at a steady pace; any touch or wheel hands control back
  const onHint = (e) => {
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const end = track.offsetTop + (track.offsetHeight - window.innerHeight) * 0.97;
    if (reduced) {
      window.scrollTo({ top: end, behavior: 'instant' });
      return;
    }
    const run = animate(window.scrollY, end, {
      duration: 8,
      ease: [0.4, 0, 0.5, 1],
      onUpdate: (y) => window.scrollTo({ top: y, behavior: 'instant' }),
      onComplete: () => release(),
    });
    const events = ['wheel', 'touchstart', 'keydown'];
    const release = () => {
      run.stop();
      events.forEach((n) => window.removeEventListener(n, release));
    };
    events.forEach((n) => window.addEventListener(n, release, { passive: true }));
  };

  return (
    <section id="home" ref={trackRef} className="relative h-[520svh] bg-burgundy text-beige">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-royal" style={{ '--w': 'min(105vw, 60svh)' }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(150,52,84,.45),transparent_65%)]" />

        {/* the couple's monogram in the night sky, above the palace */}
        <motion.div className="absolute inset-0" style={{ opacity: monoOpacity, y: monoY, x: monoX }}>
          <motion.img
            src="/hero/palace/mono.webp"
            alt="N & N"
            className="absolute left-1/2 max-w-none"
            style={{ width: 'calc(var(--w) * .46)', x: '-50%', bottom: 'calc(var(--w) * 1.235)' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.5, ease }}
            draggable="false"
          />
        </motion.div>

        <PalaceScene progress={p} tiltX={tiltX} tiltY={tiltY} reduced={reduced} />

        {/* soft shade at the foot so the hint stays readable */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(ellipse_32%_70%_at_50%_75%,rgba(29,10,18,.8),transparent)] pointer-events-none"
          style={{ opacity: hintOpacity }}
        />

        {/* names and date, over the dimmed courtyard */}
        <motion.div className="absolute inset-0 bg-[#2a101b]/85" style={{ opacity: dimOpacity }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-10 pointer-events-none">
          <motion.img
            src="/ganesh.png"
            alt={t.invocation}
            className="relative h-20 sm:h-24 w-auto mb-6"
            style={{ opacity: dateOpacity }}
            draggable="false"
          />
          <motion.div className="relative w-[70vw] max-w-[360px] sm:max-w-[400px]" style={{ opacity: logoOpacity, scale: logoScale }}>
            <Logo tone="light" className="w-full" />
          </motion.div>
          <motion.div className="relative text-center mt-6 sm:mt-8" style={{ opacity: dateOpacity, y: dateY }}>
            <Divider className="text-gold" width="w-48" />
            <p className="font-heading uppercase tracking-[0.35em] text-gold-light text-sm sm:text-base mt-4">
              {t.hero.weekday}
            </p>
            <p className="font-heading text-3xl sm:text-4xl font-semibold mt-1">{t.hero.date}</p>
          </motion.div>
        </div>

        <div className="absolute inset-3 sm:inset-5 border border-gold/40 pointer-events-none" />
        <Corners className="text-gold/80" inset="m-4 sm:m-6" />

        {/* leaves drift over everything; diyas hang from the top */}
        {!reduced && <FallingLeaves />}
        <motion.div style={{ opacity: monoOpacity }}>
          <HangingDiya id="diya-l" className="left-[4%] sm:left-[12%] lg:left-[18%]" chain="h-[4svh] sm:h-[10svh]" delay={0.5} swing={3.4} reduced={reduced} />
          <HangingDiya id="diya-r" className="right-[4%] sm:right-[12%] lg:right-[18%]" chain="h-[8svh] sm:h-[16svh]" delay={0.8} swing={4.1} reduced={reduced} />
        </motion.div>

        <motion.a
          href="#invitation"
          onClick={onHint}
          className="absolute z-30 bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 text-gold-light"
          style={{ opacity: hintOpacity }}
          aria-label={t.hero.scroll}
        >
          <motion.span
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
          <span className="font-heading font-semibold text-sm sm:text-base tracking-[0.25em] uppercase whitespace-nowrap [text-shadow:0_1px_6px_rgba(29,10,18,.95)]">{t.hero.scroll}</span>
          <span className="block w-6 h-10 rounded-full border border-gold-light/70 relative" aria-hidden="true">
            <motion.span
              className="absolute left-1/2 top-2 -ml-[3px] w-1.5 h-1.5 rounded-full bg-gold-light"
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
