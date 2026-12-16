import { motion, useMotionTemplate, useTransform } from 'framer-motion';

/**
 * The palace as real CSS 3D layers (front to back): flowers and diya bowls, the palace front with an open doorway, two hinged doors, the couple on their pedestal, and the courtyard.
 * Opening the cover moves the camera forward through the doorway.
 *
 * All sizes are fractions of --w, the width of the palace picture (941 x 1671 px).
 * Regenerating the artwork: original picture in docs/hero-palace-original.webp.
 */
const IMG_W = 941;
const IMG_H = 1671;
const AXIS_Y = 1226; // centre of the doorway in the picture; the camera travels along this line
const LIFT = (IMG_H - AXIS_Y) / IMG_W; // doorway centre above the bottom edge
const PERSPECTIVE = 1.6;
const COUPLE_Z = -1.3;
const COURT_Z = -2.3;
const CAMERA_END = 2;
const COURT_SIZE = 3.4;
const ROOF = 0.56; // lowest roofline above the doorway centre

const w = (k) => `calc(var(--w) * ${k})`;
const px = (n) => w(n / IMG_W);
// place a layer at depth z but keep its starting size on screen unchanged
const atDepth = (z) => `translateZ(${w(z)}) scale(${(PERSPECTIVE - z) / PERSPECTIVE})`;
const layer = 'absolute inset-0 w-full h-full max-w-none select-none';
const origin = `50% ${(AXIS_Y / IMG_H) * 100}%`;
const wideOnly = 'hidden [@media(min-aspect-ratio:5/8)]:block';

/** The picture plus a mirrored copy on each side, so wide screens are filled edge to edge. */
function Wide({ src, sideSrc = src, priority }) {
  return (
    <>
      <img src={src} alt="" className={layer} draggable="false" fetchpriority={priority ? 'high' : undefined} />
      {[-1, 1].map((side) => (
        <img
          key={side}
          src={sideSrc}
          loading="lazy"
          alt=""
          className={`${layer} ${wideOnly}`}
          style={{ transform: `translateX(${side * 99.9}%) scaleX(-1)` }}
          draggable="false"
        />
      ))}
    </>
  );
}

// lamps in the picture that flicker: x, y, glow size
const LAMPS = [
  [471, 985, 190],
  [281, 1214, 130],
  [661, 1214, 130],
  [110, 600, 130],
  [830, 600, 130],
  [470, 728, 150],
  [227, 1452, 120],
  [715, 1452, 120],
];

function Glow({ x, y, size, i }) {
  return (
    <span
      className="palace-glow absolute rounded-full pointer-events-none"
      style={{ left: px(x - size / 2), top: px(y - size / 2), width: px(size), height: px(size), animationDelay: `${-i * 0.7}s` }}
    />
  );
}

function Door({ side, angle, fade }) {
  const left = side === 'L';
  const transform = useMotionTemplate`translateZ(calc(var(--w) * -0.012)) rotateY(${angle}deg)`;
  return (
    <motion.img
      src={`/hero/palace/door${side}.webp`}
      alt=""
      className="absolute max-w-none select-none"
      style={{
        left: px(left ? 316 : 471),
        top: px(1019),
        width: px(left ? 155.5 : 156),
        height: px(414),
        transformOrigin: left ? '0% 50%' : '100% 50%',
        transform,
        ...fade,
      }}
      draggable="false"
    />
  );
}

/** progress 0..1 drives the whole journey; tiltX / tiltY are small angles in degrees */
export default function PalaceScene({ progress: p, tiltX, tiltY, reduced }) {
  const camera = useTransform(p, [0, 0.16, 0.34, 0.54, 0.72], reduced ? [0, 0, 0, 0, 0] : [0, 0.22, 0.85, 1.5, CAMERA_END]);
  const open = useTransform(p, [0.03, 0.3], [0, 1]);
  const angleL = useTransform(open, [0, 1], [0, 104]);
  const angleR = useTransform(open, [0, 1], [0, -104]);

  // keep the floor on the bottom edge until the doorway reaches mid-screen, then travel level
  const lift = useTransform(camera, (c) => (LIFT * PERSPECTIVE) / Math.max(0.2, PERSPECTIVE - c));
  const camY = useMotionTemplate`translateY(calc(var(--w) * ${LIFT} - min(var(--w) * ${lift}, 50svh)))`;
  const sceneTransform = useMotionTemplate`translateZ(calc(var(--w) * ${camera})) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

  // each layer disappears just before the camera passes through it
  const past = (from, to) => ({
    opacity: useTransform(camera, [from, to], [1, 0]),
    visibility: useTransform(camera, (c) => (c >= to ? 'hidden' : 'visible')),
  });
  const front = past(0.95, 1.2);
  const doors = past(1.0, 1.2);
  const palace = past(1.26, 1.44);
  const spill = useTransform(open, [0, 1], [0, 0.85]);
  // the courtyard is taller than the palace front, so trim it until the camera is inside
  const courtClip = useTransform(camera, (c) => {
    const shown = c > 1.3 ? COURT_SIZE / 2 : (ROOF * (PERSPECTIVE - COURT_Z - c)) / (PERSPECTIVE - c);
    return `inset(${Math.max(0, 50 - (shown / COURT_SIZE) * 100)}% -100% 0% -100%)`;
  });
  const inside = useTransform(open, [0, 0.02], ['hidden', 'visible']);

  return (
    <motion.div
      className="absolute inset-0"
      style={{ transform: camY, perspective: w(PERSPECTIVE), perspectiveOrigin: `50% calc(100% - var(--w) * ${LIFT})` }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute bottom-0 left-1/2"
        style={{
          width: 'var(--w)',
          height: px(IMG_H),
          marginLeft: w(-0.5),
          transformStyle: 'preserve-3d',
          transformOrigin: origin,
          transform: sceneTransform,
          willChange: 'transform',
        }}
      >
        {/* courtyard */}
        <motion.div
          className="absolute"
          style={{
            left: w(0.5 - COURT_SIZE / 2),
            top: w(AXIS_Y / IMG_W - COURT_SIZE / 2),
            width: w(COURT_SIZE),
            height: w(COURT_SIZE),
            transform: `translateZ(${w(COURT_Z)})`,
            visibility: inside,
            clipPath: courtClip,
          }}
        >
          <Wide src="/hero/palace/court.webp" />
        </motion.div>

        {/* the couple on the pedestal */}
        <motion.div
          className="absolute"
          style={{ left: w(0.19), top: w(AXIS_Y / IMG_W - 0.354), width: w(0.62), height: w(0.71), transform: `translateZ(${w(COUPLE_Z)})`, visibility: inside }}
        >
          <img
            src="/hero/palace/rangoli.webp"
            alt=""
            className="absolute max-w-none"
            style={{ left: '-30%', width: '160%', bottom: '-14%' }}
            draggable="false"
          />
          <img src="/hero/palace/pedestal.webp" alt="" className="absolute bottom-0 left-0 w-full max-w-none" draggable="false" />
          <img
            src="/hero/couple.webp"
            alt=""
            className="absolute max-w-none select-none"
            style={{ left: '26.5%', width: '47%', bottom: '28.5%', filter: 'sepia(.12) saturate(1.08) brightness(.98)' }}
            draggable="false"
            decoding="async"
          />
        </motion.div>

        {/* doors, set slightly back inside the arch */}
        <Door side="L" angle={angleL} fade={doors} />
        <Door side="R" angle={angleR} fade={doors} />

        {/* palace front */}
        <motion.div className="absolute inset-0" style={palace}>
          <Wide src="/hero/palace/facade.webp" sideSrc="/hero/palace/facade-side.webp" priority />
          {LAMPS.map(([x, y, size], i) => (
            <Glow key={`${x}-${y}`} x={x} y={y} size={size} i={i} />
          ))}
          {/* warm light falling on the steps as the doors open */}
          <motion.span
            className="absolute"
            style={{
              left: px(250),
              top: px(1428),
              width: px(442),
              height: px(243),
              opacity: spill,
              background: 'radial-gradient(ellipse 50% 100% at 50% 0%, rgba(255,205,120,.75), rgba(255,180,90,.25) 55%, transparent 78%)',
            }}
          />
        </motion.div>

        {/* flowers and diya bowls nearest to the guest */}
        <motion.div className="absolute inset-0" style={{ ...front, transform: atDepth(0.16), transformOrigin: origin }}>
          <Wide src="/hero/palace/front.webp" />
          <Glow x={59} y={1515} size={170} i={2} />
          <Glow x={882} y={1515} size={170} i={5} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
