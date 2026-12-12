/* Hand-drawn SVG motifs in muted gold — no image downloads needed. */

export function Corner({ className = '', style }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M6 114 V30 Q6 6 30 6 H114" />
        <path d="M14 114 V36 Q14 14 36 14 H114" opacity=".55" />
        {/* paisley / leaf flourish */}
        <path d="M24 60 C24 40 40 24 60 24" />
        <path d="M30 46 C38 38 40 30 36 24 C30 30 28 38 30 46Z" fill="currentColor" fillOpacity=".18" />
        <path d="M46 30 C38 38 30 40 24 36 C30 30 38 28 46 30Z" fill="currentColor" fillOpacity=".18" />
        <path d="M40 40 C52 46 58 58 56 72" opacity=".7" />
        <path d="M40 40 C46 52 58 58 72 56" opacity=".7" />
      </g>
      <circle cx="30" cy="30" r="4" fill="currentColor" />
      <circle cx="58" cy="74" r="2.2" fill="currentColor" />
      <circle cx="74" cy="58" r="2.2" fill="currentColor" />
      <circle cx="10" cy="96" r="1.6" fill="currentColor" />
      <circle cx="96" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Four corners positioned inside a relatively-positioned parent. */
/**
 * Tall "‖" bars, like the double dandas printed around a shloka.
 * Stretches to the height of its flex row, so one pair spans every line.
 */
export function Danda({ className = 'text-burgundy', flip = false }) {
  // The wrapper takes the text's height; the bars fill it (an SVG alone would size itself from its viewBox).
  return (
    <span className={`relative w-3 sm:w-3.5 self-stretch shrink-0 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 14 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
        fill="currentColor"
      >
        {/* thick outer bar and slimmer inner bar, both tapering to points */}
        <path d="M3.5 0 C5.6 18 5.6 82 3.5 100 C1.4 82 1.4 18 3.5 0 Z" />
        <path d="M10 6 C11.4 24 11.4 76 10 94 C8.6 76 8.6 24 10 6 Z" />
      </svg>
    </span>
  );
}

export function Corners({ size = 'w-14 h-14 sm:w-20 sm:h-20', inset = 'm-2 sm:m-3', className = 'text-gold' }) {
  const base = `pointer-events-none absolute ${size} ${inset} ${className}`;
  return (
    <>
      <Corner className={`${base} left-0 top-0`} />
      <Corner className={`${base} right-0 top-0`} style={{ transform: 'scaleX(-1)' }} />
      <Corner className={`${base} left-0 bottom-0`} style={{ transform: 'scaleY(-1)' }} />
      <Corner className={`${base} right-0 bottom-0`} style={{ transform: 'scale(-1,-1)' }} />
    </>
  );
}

/** Horizontal divider: line — lotus — line */
export function Divider({ className = 'text-gold', width = 'w-56' }) {
  return (
    <svg viewBox="0 0 240 24" className={`${width} h-6 mx-auto ${className}`} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M6 12 H92" />
        <path d="M148 12 H234" />
        <path d="M120 3 C126 8 126 16 120 21 C114 16 114 8 120 3Z" fill="currentColor" fillOpacity=".25" />
        <path d="M120 21 C112 20 104 16 100 10 C108 9 116 13 120 21Z" fill="currentColor" fillOpacity=".15" />
        <path d="M120 21 C128 20 136 16 140 10 C132 9 124 13 120 21Z" fill="currentColor" fillOpacity=".15" />
      </g>
      <circle cx="96" cy="12" r="1.8" fill="currentColor" />
      <circle cx="144" cy="12" r="1.8" fill="currentColor" />
      <circle cx="4" cy="12" r="1.4" fill="currentColor" />
      <circle cx="236" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Concentric mandala used as a soft background watermark. */
export function Mandala({ className = '', petals = 16 }) {
  const items = Array.from({ length: petals });
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth=".6">
        <circle r="96" />
        <circle r="92" strokeDasharray="1 3" />
        <circle r="62" />
        <circle r="30" />
        <circle r="12" />
        {items.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / petals) * i})`}>
            <path d="M0 -30 C10 -44 10 -54 0 -62 C-10 -54 -10 -44 0 -30Z" />
            <path d="M0 -62 C14 -72 16 -84 0 -92 C-16 -84 -14 -72 0 -62Z" />
            <circle cy="-77" r="2" />
          </g>
        ))}
        {items.map((_, i) => (
          <path key={`s${i}`} transform={`rotate(${(360 / petals) * i + 360 / petals / 2})`} d="M0 -12 C5 -18 5 -24 0 -30 C-5 -24 -5 -18 0 -12Z" />
        ))}
      </g>
    </svg>
  );
}

/** Toran-style hanging garland along the top of a section. */
export function Toran({ className = 'text-gold' }) {
  const n = 13;
  return (
    <svg viewBox="0 0 520 44" preserveAspectRatio="none" className={`w-full h-8 sm:h-10 ${className}`} aria-hidden="true" fill="none">
      <path d="M0 4 H520" stroke="currentColor" strokeWidth="1" />
      <path d="M0 8 H520" stroke="currentColor" strokeWidth=".6" strokeDasharray="2 4" />
      {Array.from({ length: n }).map((_, i) => {
        const x = 20 + i * 40;
        return (
          <g key={i} stroke="currentColor" strokeWidth=".9">
            <path d={`M${x} 8 V18`} />
            <path d={`M${x} 18 C${x + 7} 24 ${x + 6} 34 ${x} 40 C${x - 6} 34 ${x - 7} 24 ${x} 18Z`} fill="currentColor" fillOpacity=".2" />
            <path d={`M${x + 20} 8 Q${x + 10} 20 ${x} 8`} opacity=".6" />
          </g>
        );
      })}
    </svg>
  );
}

/** Small kalash motif for the wedding card header. */
export function Kalash({ className = 'w-12 h-12 text-gold' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 6 C36 10 36 14 32 18 C28 14 28 10 32 6Z" fill="currentColor" fillOpacity=".25" />
        <path d="M22 18 C26 14 30 16 32 18 C34 16 38 14 42 18" />
        <path d="M18 20 C24 22 40 22 46 20" />
        <path d="M24 24 H40" />
        <path d="M24 24 C14 30 14 48 24 54 H40 C50 48 50 30 40 24" fill="currentColor" fillOpacity=".08" />
        <path d="M18 38 H46" strokeDasharray="1.5 3" />
        <path d="M26 58 H38" />
        <path d="M24 54 L26 58 M40 54 L38 58" />
      </g>
      <circle cx="32" cy="44" r="2.5" fill="currentColor" />
    </svg>
  );
}

/** Corner flourish for OrnateCard: diamond, paisley on the diagonal, inner arc and dots. Drawn for the top-left corner. */
function CardCorner({ className = '', style }) {
  return (
    <svg viewBox="0 0 44 44" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M6 30 V12 Q6 6 12 6 H30" stroke="currentColor" strokeWidth="1.2" />
      <path d="M11 24 Q11 11 24 11" stroke="currentColor" strokeWidth="0.8" strokeOpacity=".7" />
      <path d="M2 6 L6 2 L10 6 L6 10 Z" fill="currentColor" />
      <path d="M14 14 C20 13.5 25 18 25 25 C18 25 13.5 20 14 14 Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="21.5" cy="21.5" r="1.6" fill="currentColor" />
      <circle cx="35" cy="6" r="1.3" fill="currentColor" />
      <circle cx="40" cy="6" r="0.9" fill="currentColor" fillOpacity=".7" />
      <circle cx="6" cy="35" r="1.3" fill="currentColor" />
      <circle cx="6" cy="40" r="0.9" fill="currentColor" fillOpacity=".7" />
    </svg>
  );
}

/** Small lotus used as the top medallion of OrnateCard. */
function LotusMark({ className = '' }) {
  return (
    <svg viewBox="0 0 32 20" className={className} fill="none" aria-hidden="true">
      <path d="M16 2 C19 6 19 12 16 17 C13 12 13 6 16 2 Z" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeWidth="1" />
      <path d="M16 17 C12 16 7 12 6 6 C10 7 14 11 16 17 Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeWidth="1" />
      <path d="M16 17 C20 16 25 12 26 6 C22 7 18 11 16 17 Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeWidth="1" />
      <path d="M2 17.5 H30" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Ivory card with a designer gold frame: outer rule, inset double rule,
 * ornamental corners, a lotus medallion on top and a diamond at the bottom.
 */
export function OrnateCard({ children, className = '' }) {
  const corner = 'pointer-events-none absolute w-10 h-10 sm:w-11 sm:h-11 text-gold';
  return (
    <div className={`relative bg-ivory rounded-md shadow-card border border-gold/60 ${className}`}>
      {/* soft paper glow */}
      <div className="pointer-events-none absolute inset-0 rounded-md bg-[radial-gradient(ellipse_at_center,rgba(255,253,248,0)_55%,rgba(182,154,101,.10))]" />
      {/* inset double rule */}
      <div className="pointer-events-none absolute inset-[7px] border border-gold/55" />
      <div className="pointer-events-none absolute inset-[11px] border border-gold/25" />
      <CardCorner className={`${corner} left-0 top-0`} />
      <CardCorner className={`${corner} right-0 top-0`} style={{ transform: 'scaleX(-1)' }} />
      <CardCorner className={`${corner} left-0 bottom-0`} style={{ transform: 'scaleY(-1)' }} />
      <CardCorner className={`${corner} right-0 bottom-0`} style={{ transform: 'scale(-1,-1)' }} />
      {/* top medallion */}
      <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-beige px-2">
        <span className="w-1 h-1 rotate-45 bg-gold" />
        <LotusMark className="w-8 h-5 text-gold" />
        <span className="w-1 h-1 rotate-45 bg-gold" />
      </span>
      {/* bottom diamond */}
      <span className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 flex items-center gap-1 bg-beige px-2 py-0.5">
        <span className="w-1 h-1 rounded-full bg-gold/70" />
        <span className="w-2 h-2 rotate-45 border border-gold bg-ivory" />
        <span className="w-1 h-1 rounded-full bg-gold/70" />
      </span>
      <div className="relative">{children}</div>
    </div>
  );
}
