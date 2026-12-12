import { useState } from 'react';
import config from '../config.js';
import { Mandala } from './Ornaments.jsx';

/**
 * Shows the supplied logo (config.logoSrc). Until the real logo is added — or if it
 * fails to load — a typographic placeholder in the same palette is rendered.
 */
export default function Logo({ tone = 'light', className = '' }) {
  const [failed, setFailed] = useState(false);
  const light = tone === 'light';
  const src = config.logoSrc && (typeof config.logoSrc === 'string' ? config.logoSrc : config.logoSrc[tone]);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt="Nishang weds Naiya"
        className={`mx-auto object-contain ${className}`}
        onError={() => setFailed(true)}
        decoding="async"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label="Nishang weds Naiya"
      className={`relative mx-auto aspect-square flex items-center justify-center ${className}`}
    >
      <Mandala className={`absolute inset-0 w-full h-full ${light ? 'text-gold/60' : 'text-gold/45'} animate-spin-slow`} />
      <div
        className={`relative flex flex-col items-center justify-center rounded-full aspect-square w-[58%] ${
          light ? 'bg-burgundy-dark/70 ring-1 ring-gold/70' : 'bg-ivory ring-1 ring-gold/70'
        }`}
      >
        <span lang="en" className={`leading-none text-[clamp(2rem,9vw,3.4rem)] ${light ? 'text-beige' : 'text-burgundy'}`} style={{ fontFamily: "'Great Vibes', cursive" }}>
          Nishang
        </span>
        <span lang="en" className="uppercase tracking-[0.35em] text-gold text-[clamp(.55rem,2vw,.75rem)] my-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          weds
        </span>
        <span lang="en" className={`leading-none text-[clamp(2rem,9vw,3.4rem)] ${light ? 'text-beige' : 'text-burgundy'}`} style={{ fontFamily: "'Great Vibes', cursive" }}>
          Naiya
        </span>
      </div>
    </div>
  );
}
