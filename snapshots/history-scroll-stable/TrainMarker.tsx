"use client";

/** White Sapsan-style high-speed EMU, side view, facing right. */
export function TrainMarker() {
  return (
    <svg
      width="148"
      height="44"
      viewBox="0 0 296 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block drop-shadow-[0_0_16px_rgba(255,255,255,0.25)]"
      aria-hidden
    >
      <ellipse cx="148" cy="82" rx="128" ry="4.5" fill="rgba(0,0,0,0.4)" />

      {/* Pantograph */}
      <path d="M118 14 V8 M118 8 H126 M126 8 V12" stroke="#8b95a8" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="114" y="12" width="16" height="3" rx="1" fill="#c5d0e0" />

      {/* Tail car */}
      <path d="M8 30 H52 V62 H8 V30 Z" fill="#f7f9fc" />
      <path d="M8 30 H52 V36 H8 V30 Z" fill="#e8ecf2" />
      <rect x="14" y="36" width="13" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="31" y="36" width="13" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="8" y="54" width="44" height="2" fill="#d0d8e4" />

      {/* Car 2 */}
      <rect x="54" y="30" width="54" height="32" rx="1" fill="#f7f9fc" />
      <rect x="54" y="30" width="54" height="6" fill="#e8ecf2" />
      <rect x="60" y="38" width="14" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="78" y="38" width="14" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="96" y="38" width="8" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="54" y="54" width="54" height="2" fill="#d0d8e4" />

      {/* Car 3 */}
      <rect x="110" y="30" width="54" height="32" rx="1" fill="#f7f9fc" />
      <rect x="110" y="30" width="54" height="6" fill="#e8ecf2" />
      <rect x="116" y="38" width="14" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="134" y="38" width="14" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="152" y="38" width="8" height="10" rx="1" fill="url(#sapsanGlass)" />
      <rect x="110" y="54" width="54" height="2" fill="#d0d8e4" />

      {/* Head car — Sapsan duckbill nose */}
      <path
        d="M164 30 H198 C218 30 236 34 252 44 C268 54 280 58 288 58 H164 V30 Z"
        fill="#f7f9fc"
      />
      <path d="M164 30 H198 V36 H164 V30 Z" fill="#e8ecf2" />
      <path
        d="M198 36 H222 L228 44 L222 52 H198 V36 Z"
        fill="url(#sapsanGlass)"
      />
      <path
        d="M240 40 C258 42 274 44 288 44 L288 48 C274 48 258 46 240 44 Z"
        fill="#e8ecf2"
      />

      {/* Red accent stripe (subtle Sapsan detail) */}
      <path d="M12 56 H280" stroke="#c43c3c" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M12 58.5 H280" stroke="#8b95a8" strokeWidth="0.8" strokeLinecap="round" opacity="0.4" />

      {/* Bogies / wheels */}
      <g fill="#2a3040" stroke="#5a6478" strokeWidth="0.8">
        <rect x="22" y="64" width="22" height="5" rx="1.5" />
        <circle cx="28" cy="72" r="4" />
        <circle cx="38" cy="72" r="4" />

        <rect x="68" y="64" width="22" height="5" rx="1.5" />
        <circle cx="74" cy="72" r="4" />
        <circle cx="84" cy="72" r="4" />

        <rect x="124" y="64" width="22" height="5" rx="1.5" />
        <circle cx="130" cy="72" r="4" />
        <circle cx="140" cy="72" r="4" />

        <rect x="210" y="64" width="22" height="5" rx="1.5" />
        <circle cx="216" cy="72" r="4" />
        <circle cx="226" cy="72" r="4" />
      </g>

      <defs>
        <linearGradient id="sapsanGlass" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="rgba(110,180,230,0.55)" />
          <stop offset="1" stopColor="rgba(60,100,140,0.35)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
