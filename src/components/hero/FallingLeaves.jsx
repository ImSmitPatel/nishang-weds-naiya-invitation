/**
 * Leaves and marigold petals drifting down from the top of the hero.
 * Pure CSS animation (see .leaf-fall / .leaf-sway in index.css), so it stays smooth on phones.
 */

// Colours taken from the jharokha artwork: peach leaves, sage leaves, marigold petals.
const COLORS = ['#E8A585', '#DB9473', '#F0B79A', '#B4B08A', '#9FA77E', '#F2B33D', '#F08C2E'];

function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rnd = seeded(1102);
const LEAVES = Array.from({ length: 18 }, (_, i) => {
  const color = COLORS[Math.floor(rnd() * COLORS.length)];
  const petal = color === '#F2B33D' || color === '#F08C2E';
  const near = rnd() > 0.65; // a few bigger, closer leaves
  return {
    id: i,
    left: (i / 18) * 100 + rnd() * 5,
    size: (near ? 18 : 10) + rnd() * (near ? 10 : 8),
    fall: 11 + rnd() * 9,
    delay: rnd() * 20,
    sway: 2.6 + rnd() * 2.4,
    drift: Math.round((rnd() - 0.5) * 160),
    rot: Math.round(rnd() * 360),
    opacity: near ? 0.95 : 0.55 + rnd() * 0.3,
    color,
    petal,
    hideOnMobile: i % 3 === 2,
  };
});

export default function FallingLeaves() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {LEAVES.map((l) => (
        <span
          key={l.id}
          className={`leaf-fall absolute top-0 ${l.hideOnMobile ? 'hidden sm:block' : ''}`}
          style={{ left: `${l.left}%`, animationDuration: `${l.fall}s`, animationDelay: `-${l.delay}s`, '--drift': `${l.drift}px` }}
        >
          <span className="leaf-sway block" style={{ animationDuration: `${l.sway}s`, animationDelay: `-${l.delay % l.sway}s` }}>
            <svg
              width={l.size}
              height={l.size * (l.petal ? 1.1 : 1.7)}
              viewBox={l.petal ? '0 0 20 22' : '0 0 20 34'}
              style={{ transform: `rotate(${l.rot}deg)`, opacity: l.opacity }}
            >
              {l.petal ? (
                <path d="M10 1 C17 3 19 12 15 18 C13 21 7 21 5 18 C1 12 3 3 10 1 Z" fill={l.color} />
              ) : (
                <>
                  <path d="M10 1 C18 9 18 23 10 33 C2 23 2 9 10 1 Z" fill={l.color} />
                  <path d="M10 4 V31" stroke="rgba(255,250,240,.45)" strokeWidth=".9" />
                </>
              )}
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
