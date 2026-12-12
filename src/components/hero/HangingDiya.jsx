import { motion } from 'framer-motion';

/**
 * A brass diya hanging on a beaded chain from the top of the hero.
 * It drops in on load, then swings gently; the flame flickers (CSS, see index.css).
 */
export default function HangingDiya({ className = '', chain = 'h-[12svh]', delay = 0, swing = 3.6, reduced = false, id }) {
  return (
    <motion.div
      className={`absolute top-0 z-20 pointer-events-none ${className}`}
      initial={reduced ? false : { y: '-110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 38, damping: 9, delay }}
      aria-hidden="true"
    >
      <motion.div
        className="flex flex-col items-center origin-top"
        animate={reduced ? undefined : { rotate: [-4.5, 4.5] }}
        transition={{ duration: swing, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: delay + 0.6 }}
      >
        <span className={`hero-chain block w-2 ${chain}`} />
        <div className="relative w-14 sm:w-[4.5rem]">
          <span className="diya-halo absolute left-1/2 top-[22%] -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-52 sm:h-52 rounded-full" />
          <DiyaSvg id={id} />
        </div>
      </motion.div>
    </motion.div>
  );
}

function DiyaSvg({ id }) {
  const g = (n) => `${id}-${n}`;
  return (
    <svg viewBox="0 0 80 118" className="relative w-full h-auto overflow-visible">
      <defs>
        <linearGradient id={g('brass')} x1="0" x2="1">
          <stop offset="0" stopColor="#8E7646" />
          <stop offset=".45" stopColor="#E6CF98" />
          <stop offset="1" stopColor="#8E7646" />
        </linearGradient>
        <linearGradient id={g('bowl')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D88A4E" />
          <stop offset=".55" stopColor="#A9512B" />
          <stop offset="1" stopColor="#6E2A17" />
        </linearGradient>
        <radialGradient id={g('flame')} cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#FFFBEA" />
          <stop offset=".35" stopColor="#FFE38A" />
          <stop offset=".75" stopColor="#FFA733" />
          <stop offset="1" stopColor="#E8641B" />
        </radialGradient>
      </defs>

      {/* hook ring + two suspension chains */}
      <circle cx="40" cy="3" r="2.6" fill="none" stroke={`url(#${g('brass')})`} strokeWidth="1.6" />
      <path d="M40 5 L13 62 M40 5 L67 62" stroke="#C9AE74" strokeWidth="1.1" strokeDasharray="2.4 1.6" />
      <path d="M33 10 Q40 6 47 10 L45 14 Q40 11 35 14 Z" fill={`url(#${g('brass')})`} />

      {/* flame */}
      <g className="diya-flame">
        <path d="M40 60 C30 54 32 43 40 27 C48 43 50 54 40 60 Z" fill={`url(#${g('flame')})`} />
        <path d="M40 59 C36 56 37 50 40 44 C43 50 44 56 40 59 Z" fill="#FFFDF4" opacity=".85" />
      </g>

      {/* bowl */}
      <path d="M8 62 Q40 101 72 62 Z" fill={`url(#${g('bowl')})`} />
      <path d="M12 69 Q40 92 68 69" fill="none" stroke={`url(#${g('brass')})`} strokeWidth="2.2" />
      {[20, 30, 40, 50, 60].map((x) => (
        <circle key={x} cx={x} cy={x === 40 ? 80.5 : x === 30 || x === 50 ? 79 : 75.5} r="1.3" fill="#F3E1B5" />
      ))}
      <ellipse cx="40" cy="62" rx="32" ry="5.5" fill={`url(#${g('brass')})`} />
      <ellipse cx="40" cy="61.4" rx="27" ry="3.4" fill="#5A2414" />
      <path d="M67 61 Q76 58 78 55 Q76 62 69 64 Z" fill={`url(#${g('brass')})`} />

      {/* tassel */}
      <path d="M40 81 V98" stroke="#C9AE74" strokeWidth="1.2" />
      <circle cx="40" cy="99.5" r="2.6" fill={`url(#${g('brass')})`} />
      <path d="M40 102 C36 108 37 113 40 117 C43 113 44 108 40 102 Z" fill="#6B3446" stroke="#D9C49A" strokeWidth=".8" />
    </svg>
  );
}
