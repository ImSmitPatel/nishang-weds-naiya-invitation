/**
 * Original illustrations for the ceremony scrolls, drawn in the site palette
 * (burgundy, gold, cream) so they sit with the recoloured Ganesh and Varyatra art.
 * Figures are faceless, matching the other artwork.
 */

const C = {
  ink: '#4E1525',
  burgundy: '#7A2A3A',
  rose: '#A2405C',
  gold: '#B69A65',
  goldLight: '#E2CDA0',
  cream: '#F6ECD6',
  skin: '#E6C79A',
  skinShade: '#CFA878',
  sage: '#9FA77E',
  sageDark: '#7E8A5E',
};

function Sparkle({ x, y, s = 1 }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -6 C1 -1 1 -1 6 0 C1 1 1 1 0 6 C-1 1 -1 1 -6 0 C-1 -1 -1 -1 0 -6 Z"
      fill={C.gold}
    />
  );
}

function Note({ x, y, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={C.gold} stroke={C.gold}>
      <ellipse cx="0" cy="10" rx="4.2" ry="3.1" transform="rotate(-20 0 10)" stroke="none" />
      <path d="M3.6 9 V-7 Q9 -4 10 2" fill="none" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function SangeetArt({ className = '' }) {
  const booti = [
    [90, 138], [110, 133], [128, 140], [83, 166], [101, 162], [119, 164], [137, 169],
    [76, 192], [95, 190], [114, 191], [133, 192], [149, 196],
  ];
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sg-lehenga" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E3046" />
          <stop offset="1" stopColor="#56172A" />
        </linearGradient>
        <linearGradient id="sg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EAD7A6" />
          <stop offset="1" stopColor="#B69A65" />
        </linearGradient>
        <linearGradient id="sg-sherwani" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9D9B6" />
          <stop offset=".5" stopColor="#F7EEDB" />
          <stop offset="1" stopColor="#DCC89E" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="227" rx="62" ry="5" fill={C.ink} opacity=".12" />

      {/* ---- groom, behind ---- */}
      <path d="M70 150 L67 222 L77 222 L80 150 Z" fill={C.burgundy} />
      <path d="M84 150 L86 222 L95 222 L93 150 Z" fill={C.burgundy} />
      <ellipse cx="71" cy="223" rx="7" ry="2.6" fill={C.ink} />
      <ellipse cx="91" cy="223" rx="7" ry="2.6" fill={C.ink} />
      {/* raised arm: gold outline under a cream sleeve */}
      <path d="M70 70 Q58 46 52 21" fill="none" stroke={C.gold} strokeWidth="10.5" strokeLinecap="round" />
      <path d="M70 70 Q58 46 52 21" fill="none" stroke="url(#sg-sherwani)" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M53 26 L50 22" stroke={C.gold} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="50" cy="13" rx="3.8" ry="7" transform="rotate(-14 50 13)" fill={C.skin} />
      <path d="M66 64 Q82 57 98 64 L101 152 Q83 158 63 152 Z" fill="url(#sg-sherwani)" stroke={C.gold} strokeWidth="1" />
      <path d="M82 62 V152" stroke={C.gold} strokeWidth="1" />
      {[74, 84, 94, 104, 114].map((y) => (
        <circle key={y} cx="82" cy={y} r="1.3" fill={C.gold} />
      ))}
      <path d="M68 64 Q81 92 95 116 L99 109 Q87 86 75 61 Z" fill={C.burgundy} />
      <path d="M71 66 Q83 92 96 113" fill="none" stroke={C.goldLight} strokeWidth=".8" strokeDasharray="1.5 2" />
      <rect x="78" y="52" width="8" height="10" rx="2" fill={C.skinShade} />
      <circle cx="82" cy="44" r="11" fill={C.skin} />
      <path d="M71 45 Q69 30 82 30 Q95 30 93 45 Q91 36 82 36 Q74 36 71 45 Z" fill={C.ink} />

      {/* ---- bride, in front ---- */}
      {/* dupatta from the raised hand, behind her arm */}
      <path d="M146 27 Q172 44 172 76 Q172 104 158 124 Q165 98 158 76 Q151 56 139 44 Z" fill={C.rose} />
      <path d="M150 32 Q179 58 178 96 L171 92 Q172 64 147 38 Z" fill="#B85A72" />
      <path d="M146 27 Q172 44 172 76 Q172 104 158 124" fill="none" stroke={C.gold} strokeWidth="1.2" />
      {/* lehenga */}
      <path
        d="M100 98 Q95 101 92 112 L58 214 Q62 222 72 220 Q80 228 90 222 Q100 230 110 222 Q120 230 130 222 Q140 228 148 220 Q158 222 162 214 L128 112 Q125 101 120 98 Z"
        fill="url(#sg-lehenga)"
      />
      <path d="M104 101 L80 219 M110 101 L110 224 M116 101 L140 219 M98 106 L66 212 M122 106 L154 212" stroke={C.ink} strokeOpacity=".35" strokeWidth="1" />
      {booti.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill={C.goldLight}>
          <circle r="1.6" />
          <circle cy="3" r=".8" />
        </g>
      ))}
      <path d="M62 203 Q110 212 158 203" fill="none" stroke={C.gold} strokeWidth="1.2" />
      <path
        d="M58 214 Q62 222 72 220 Q80 228 90 222 Q100 230 110 222 Q120 230 130 222 Q140 228 148 220 Q158 222 162 214"
        fill="none"
        stroke="url(#sg-gold)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* blouse and waistband */}
      <path d="M101 72 Q111 67 121 72 L123 97 Q110 100 98 97 Z" fill="url(#sg-gold)" />
      {[[106, 78], [114, 78], [110, 85], [104, 91], [116, 91]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r=".9" fill={C.burgundy} />
      ))}
      <path d="M97 96 Q110 101 123 96 L124 102 Q110 106 96 102 Z" fill={C.gold} />
      {/* lowered arm holding a fold of dupatta */}
      <path d="M96 110 Q88 142 93 172 Q101 150 101 112 Z" fill={C.rose} />
      <path d="M102 76 Q93 92 96 109" fill="none" stroke={C.skin} strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="96" cy="111" r="3.8" fill={C.skin} />
      <path d="M95.5 101 L100 102.5" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
      {/* raised arm */}
      <path d="M119 76 Q134 56 145 28" fill="none" stroke={C.skin} strokeWidth="5.8" strokeLinecap="round" />
      <path d="M138.5 41 L145 44.5 M137 45 L143.5 48.5" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="147" cy="20" rx="3.6" ry="6.6" transform="rotate(20 147 20)" fill={C.skin} />
      {/* head, hair, tikka */}
      <rect x="107" y="58" width="8" height="13" rx="2" fill={C.skinShade} />
      <path d="M101 52 Q100 66 104 86 Q109 74 106 58 Z" fill={C.ink} />
      <circle cx="111" cy="50" r="10.5" fill={C.skin} />
      <path d="M100 51 Q99 37 111 37 Q123 37 122 51 Q117 43 111 43 Q104 43 100 51 Z" fill={C.ink} />
      <path d="M111 37 V43" stroke={C.gold} strokeWidth=".9" />
      <circle cx="111" cy="44.2" r="1.7" fill={C.gold} />

      {/* music in the air */}
      <Note x={24} y={96} s={1.1} r={-12} />
      <Note x={176} y={150} s={0.9} r={10} />
      <Note x={34} y={168} s={0.75} r={8} />
      <Sparkle x={30} y={40} s={0.8} />
      <Sparkle x={168} y={14} s={0.65} />
      <Sparkle x={186} y={118} s={0.55} />
      <Sparkle x={20} y={132} s={0.5} />
    </svg>
  );
}

/** Mameru: the maternal family's gifts — kalash on a brass thali, wrapped gifts, folded sarees, diyas, marigold toran. */
export function MameraArt({ className = '' }) {
  // marigold toran: points along a quadratic curve
  const P0 = [14, 22];
  const P1 = [110, 60];
  const P2 = [206, 22];
  const flowers = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const x = (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t ** 2 * P2[0];
    const y = (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t ** 2 * P2[1];
    return { x, y, i };
  });
  const leaf = 'M0 0 C5 6 5 15 0 22 C-5 15 -5 6 0 0 Z';

  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mm-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9C7F48" />
          <stop offset=".45" stopColor="#EBD7A4" />
          <stop offset="1" stopColor="#9C7F48" />
        </linearGradient>
        <linearGradient id="mm-thali" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAD39C" />
          <stop offset="1" stopColor="#A88B54" />
        </linearGradient>
        <radialGradient id="mm-flame" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#FFF8E1" />
          <stop offset=".5" stopColor="#F3C86A" />
          <stop offset="1" stopColor="#D9822B" />
        </radialGradient>
      </defs>

      {/* toran */}
      <path d={`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} fill="none" stroke={C.gold} strokeWidth="1.2" />
      {flowers.map(({ x, y, i }) =>
        i % 3 === 1 ? (
          <path key={`l${i}`} d={leaf} transform={`translate(${x} ${y + 2}) scale(.7)`} fill={i % 2 ? C.sage : C.sageDark} />
        ) : null
      )}
      {flowers.map(({ x, y, i }) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="5" fill={i % 2 ? '#C98A3A' : '#E3B45C'} />
          <circle r="2.4" fill={i % 2 ? '#E3B45C' : '#C98A3A'} />
        </g>
      ))}

      <ellipse cx="110" cy="226" rx="92" ry="6" fill={C.ink} opacity=".12" />

      {/* thali */}
      <ellipse cx="110" cy="208" rx="92" ry="17" fill="url(#mm-thali)" />
      <ellipse cx="110" cy="205" rx="84" ry="13" fill="#E9D3A0" stroke={C.gold} strokeWidth="1" />
      <ellipse cx="110" cy="205" rx="74" ry="10" fill="none" stroke={C.gold} strokeWidth=".8" strokeDasharray="2 2.5" />

      {/* gifts, left */}
      <rect x="22" y="160" width="48" height="40" rx="2" fill={C.burgundy} />
      <rect x="42" y="160" width="8" height="40" fill={C.gold} />
      <rect x="22" y="174" width="48" height="7" fill={C.gold} />
      <rect x="30" y="134" width="34" height="27" rx="2" fill={C.cream} stroke={C.gold} strokeWidth="1" />
      <rect x="44" y="134" width="6" height="27" fill={C.rose} />
      <path d="M47 134 C38 124 34 132 47 134 C56 124 60 132 47 134 Z" fill={C.rose} />

      {/* folded sarees, right */}
      {[
        { y: 186, c: C.burgundy },
        { y: 172, c: '#C9A65E' },
        { y: 158, c: C.rose },
      ].map(({ y, c }) => (
        <g key={y}>
          <rect x="146" y={y} width="56" height="15" rx="3" fill={c} />
          <path d={`M146 ${y + 11} H202`} stroke={C.goldLight} strokeWidth="1.6" />
          <path d={`M146 ${y + 3.5} H202`} stroke={C.goldLight} strokeWidth=".7" strokeDasharray="2 2" />
        </g>
      ))}
      <ellipse cx="174" cy="152" rx="10" ry="8" fill="#8A5A3A" />
      <path d="M170 145 Q174 136 178 145" fill="none" stroke={C.sageDark} strokeWidth="2" />

      {/* kalash */}
      {[-70, -35, 0, 35, 70].map((r) => (
        <path key={r} d={leaf} transform={`translate(110 100) rotate(${180 + r}) scale(1.6)`} fill={Math.abs(r) === 35 ? C.sageDark : C.sage} />
      ))}
      <ellipse cx="110" cy="88" rx="13" ry="16" fill="#8A5A3A" />
      <path d="M104 74 Q110 66 116 74" fill="none" stroke="#6B4228" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M97 102 C99 92 121 92 123 102" fill={C.rose} />
      <rect x="95" y="104" width="30" height="14" fill="url(#mm-brass)" />
      <path d="M95 109 H125 M95 112 H125" stroke={C.rose} strokeWidth="1.3" />
      <ellipse cx="110" cy="104" rx="20" ry="4.5" fill="url(#mm-brass)" stroke="#9C7F48" strokeWidth=".8" />
      <path d="M92 118 Q68 150 86 192 L134 192 Q152 150 128 118 Z" fill="url(#mm-brass)" />
      <path d="M78 152 Q110 162 142 152" fill="none" stroke={C.burgundy} strokeWidth="3" />
      {[86, 98, 110, 122, 134].map((x) => (
        <circle key={x} cx={x} cy={x === 110 ? 160 : x === 98 || x === 122 ? 158.5 : 155.5} r="1.6" fill={C.cream} />
      ))}
      <circle cx="110" cy="138" r="7" fill="none" stroke={C.burgundy} strokeWidth="1.6" />
      <circle cx="110" cy="138" r="2.2" fill={C.burgundy} />
      <ellipse cx="110" cy="192" rx="24" ry="4" fill="#9C7F48" />

      {/* diyas */}
      {[52, 168].map((x) => (
        <g key={x} transform={`translate(${x} 212)`}>
          <path d="M0 -6 C-4 -10 -3 -16 0 -22 C3 -16 4 -10 0 -6 Z" fill="url(#mm-flame)" />
          <path d="M-11 -6 Q0 6 11 -6 Z" fill="#A9512B" />
          <ellipse cx="0" cy="-6" rx="11" ry="2.4" fill="#C9AE74" />
        </g>
      ))}

      <Sparkle x={20} y={70} s={0.7} />
      <Sparkle x={200} y={84} s={0.6} />
      <Sparkle x={140} y={74} s={0.45} />
    </svg>
  );
}

/** Havan kund: a stepped copper fire altar with a tall flame, samidha sticks and marigolds at its base. */
export function MandapArt({ className = '' }) {
  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hv-copper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A3F22" />
          <stop offset=".45" stopColor="#C8743F" />
          <stop offset="1" stopColor="#8A3F22" />
        </linearGradient>
        <linearGradient id="hv-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9C7F48" />
          <stop offset=".45" stopColor="#EBD7A4" />
          <stop offset="1" stopColor="#9C7F48" />
        </linearGradient>
        <radialGradient id="hv-flame" cx=".5" cy=".8" r=".75">
          <stop offset="0" stopColor="#FFF8E1" />
          <stop offset=".45" stopColor="#F3C86A" />
          <stop offset="1" stopColor="#D9822B" />
        </radialGradient>
        <radialGradient id="hv-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#F3C86A" stopOpacity=".45" />
          <stop offset="1" stopColor="#F3C86A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="112" rx="70" ry="70" fill="url(#hv-glow)" />
      <ellipse cx="110" cy="226" rx="90" ry="6" fill={C.ink} opacity=".12" />

      {/* flames */}
      <path d="M110 150 C80 130 86 92 110 40 C134 92 140 130 110 150 Z" fill="url(#hv-flame)" />
      <path d="M86 156 C70 142 74 120 88 98 C96 122 102 142 86 156 Z" fill="#E9A64A" />
      <path d="M134 156 C150 142 146 120 132 98 C124 122 118 142 134 156 Z" fill="#E9A64A" />
      <path d="M110 152 C98 142 100 124 110 100 C120 124 122 142 110 152 Z" fill="#FFF3D0" />

      {/* samidha (wood sticks) */}
      <path d="M70 164 L150 148 M70 150 L150 166" stroke="#6B4228" strokeWidth="5" strokeLinecap="round" />

      {/* stepped kund: three tiers, widening downwards */}
      <rect x="66" y="158" width="88" height="16" fill="url(#hv-copper)" />
      <rect x="50" y="174" width="120" height="18" fill="url(#hv-copper)" />
      <rect x="34" y="192" width="152" height="20" fill="url(#hv-copper)" />
      {[158, 174, 192].map((y, i) => (
        <rect key={y} x={66 - i * 16 - 2} y={y - 2} width={88 + i * 32 + 4} height="4" rx="1" fill="url(#hv-brass)" />
      ))}
      <rect x="30" y="210" width="160" height="6" rx="1.5" fill="url(#hv-brass)" />
      {/* carved band */}
      {[60, 80, 100, 120, 140, 160].map((x) => (
        <path key={x} d={`M${x} 200 l5 5 l-5 5 l-5 -5 Z`} fill={C.goldLight} opacity=".8" />
      ))}

      {/* marigolds at the base */}
      {[22, 40, 180, 198].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 214 : 218})`}>
          <circle r="7" fill={i % 2 ? '#C98A3A' : '#E3B45C'} />
          <circle r="3.2" fill={i % 2 ? '#E3B45C' : '#C98A3A'} />
        </g>
      ))}

      <Sparkle x={40} y={70} s={0.7} />
      <Sparkle x={182} y={84} s={0.6} />
      <Sparkle x={154} y={44} s={0.45} />
    </svg>
  );
}
