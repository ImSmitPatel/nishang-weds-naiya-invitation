import { useEffect, useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Logo from './Logo.jsx';
import { Corners, Divider, Mandala } from './Ornaments.jsx';
import HangingDiya from './hero/HangingDiya.jsx';
import FallingLeaves from './hero/FallingLeaves.jsx';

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

  // 3D tilt of the jharokha; the couple sits deeper in Z so it parallaxes behind the arch.
  const rotateY = useTransform(sx, [-1, 1], [-13, 13]);
  const rotateX = useTransform(sy, [-1, 1], [9, -9]);
  const coupleX = useTransform(sx, [-1, 1], [9, -9]);
  const glareX = useTransform(sx, [-1, 1], [80, 20]);
  const glareY = useTransform(sy, [-1, 1], [70, 15]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,244,222,.55), rgba(255,244,222,0) 48%)`;

  // Scroll story: the jharokha recedes, then the logo zooms out into place, then the date.
  const { scrollYProgress: p } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const sceneOpacity = useTransform(p, [0, 0.06, 0.4], [1, 1, 0]);
  const sceneScale = useTransform(p, [0, 0.45], [1, reduced ? 1 : 0.8]);
  const sceneY = useTransform(p, [0, 0.45], [0, reduced ? 0 : -30]);
  const logoOpacity = useTransform(p, [0.16, 0.46], [0, 1]);
  const logoScale = useTransform(p, [0.16, 0.6], reduced ? [1, 1] : [2.8, 1]);
  const logoBlurPx = useTransform(p, [0.16, 0.5], reduced ? [0, 0] : [10, 0]);
  const logoFilter = useMotionTemplate`blur(${logoBlurPx}px)`;
  const dateOpacity = useTransform(p, [0.55, 0.72], [0, 1]);
  const dateY = useTransform(p, [0.55, 0.72], [18, 0]);
  const hintOpacity = useTransform(p, [0, 0.85, 0.97], [1, 1, 0]);

  const onHint = (e) => {
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const scrollable = track.offsetHeight - window.innerHeight;
    const target =
      p.get() < 0.7
        ? track.offsetTop + scrollable * 0.78
        : document.getElementById('invitation')?.offsetTop ?? track.offsetTop + track.offsetHeight;
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="home" ref={trackRef} className="relative h-[240svh] bg-burgundy text-beige">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-royal">
        {/* backdrop: soft glow, watermark mandalas, double gold border */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(182,154,101,.22),transparent_65%)]" />
        <Mandala className="absolute -left-40 -top-40 w-96 h-96 text-gold/15" />
        <Mandala className="absolute -right-40 -bottom-40 w-96 h-96 text-gold/15" />
        <div className="absolute inset-3 sm:inset-5 border border-gold/40 pointer-events-none" />
        <div className="absolute inset-[18px] sm:inset-[26px] border border-gold/20 pointer-events-none" />
        <Corners className="text-gold/80" inset="m-4 sm:m-6" />

        {/* stage 1: the jharokha with the couple behind it */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-10 pb-24"
          style={{ opacity: sceneOpacity, scale: sceneScale, y: sceneY }}
        >
          <motion.img
            src="/ganesh.png"
            alt={t.invocation}
            className="relative h-20 sm:h-28 w-auto mb-3 sm:mb-5 drop-shadow-[0_0_12px_rgba(217,196,154,.35)]"
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
            draggable="false"
          />

          <motion.div
            className="relative h-[min(64svh,106vw)] aspect-[696/844]"
            style={{ perspective: 1100 }}
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.3 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              {/* warm light inside the arch, deepest layer */}
              <motion.div
                className="absolute rounded-t-full bg-[radial-gradient(ellipse_at_50%_70%,rgba(242,186,120,.55),rgba(182,154,101,.18)_55%,transparent_75%)]"
                style={{ left: '27%', width: '46%', top: '30%', height: '46%', z: -140 }}
              />
              {/* the couple, standing behind the frame */}
              <motion.img
                src="/hero/couple.webp"
                alt=""
                aria-hidden="true"
                className="absolute h-auto select-none"
                style={{ left: '37.5%', width: '35%', bottom: '15%', x: coupleX, z: -70 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.9 }}
                draggable="false"
                decoding="async"
              />
              {/* the carved jharokha */}
              <img
                src="/hero/frame.webp"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full select-none drop-shadow-[0_28px_36px_rgba(30,6,14,.55)]"
                draggable="false"
                fetchpriority="high"
              />
              {/* moving light sheen, clipped to the frame's shape */}
              <motion.div
                className="absolute inset-0 mix-blend-soft-light pointer-events-none"
                style={{
                  backgroundImage: glare,
                  WebkitMaskImage: 'url(/hero/frame.webp)',
                  maskImage: 'url(/hero/frame.webp)',
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                  z: 1,
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* stage 2: logo zooms out into place, then the date */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-16 pointer-events-none">
          <motion.div
            className="relative w-[70vw] max-w-[360px] sm:max-w-[400px]"
            style={{ opacity: logoOpacity, scale: logoScale, filter: logoFilter }}
          >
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

        {/* leaves drift over everything; diyas hang from the top */}
        {!reduced && <FallingLeaves />}
        <HangingDiya id="diya-l" className="left-[7%] sm:left-[12%] lg:left-[18%]" chain="h-[7svh] sm:h-[16svh]" delay={0.5} swing={3.4} reduced={reduced} />
        <HangingDiya id="diya-r" className="right-[7%] sm:right-[12%] lg:right-[18%]" chain="h-[11svh] sm:h-[24svh]" delay={0.8} swing={4.1} reduced={reduced} />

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
          <span className="font-heading text-sm sm:text-base tracking-[0.25em] uppercase whitespace-nowrap">{t.hero.scroll}</span>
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
