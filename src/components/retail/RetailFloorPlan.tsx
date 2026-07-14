"use client";

const ZONES = [
  { id: "b2", label: "Галерея B2", floor: "−1", x: 8, y: 58, w: 38, h: 32, color: "rgba(77,143,255,0.08)" },
  { id: "main", label: "Центральный зал", floor: "1", x: 30, y: 22, w: 42, h: 48, color: "rgba(232,197,106,0.06)" },
  { id: "east", label: "Восточное крыло", floor: "1", x: 72, y: 28, w: 22, h: 38, color: "rgba(110,231,255,0.06)" },
  { id: "food", label: "Зона питания", floor: "1", x: 38, y: 52, w: 28, h: 22, color: "rgba(248,113,113,0.07)" },
  { id: "service", label: "Сервисная зона", floor: "1", x: 54, y: 38, w: 16, h: 18, color: "rgba(52,211,153,0.07)" },
];

export function RetailFloorPlan() {
  return (
    <svg
      viewBox="0 0 100 80"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <pattern id="retailGrid" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M4 0H0V4" fill="none" stroke="rgba(77,143,255,0.12)" strokeWidth="0.15" />
        </pattern>
        <linearGradient id="hallGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(77,143,255,0.12)" />
          <stop offset="100%" stopColor="rgba(77,143,255,0)" />
        </linearGradient>
      </defs>

      <rect width="100" height="80" fill="url(#retailGrid)" opacity="0.6" />

      {/* Outer building shell */}
      <path
        d="M6 14 L94 14 L94 72 L6 72 Z"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.35"
        strokeDasharray="1.5 1"
      />

      {/* Main concourse */}
      <rect x="28" y="18" width="46" height="54" rx="1.5" fill="url(#hallGlow)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.25" />

      {ZONES.map((z) => (
        <g key={z.id}>
          <rect
            x={z.x}
            y={z.y}
            width={z.w}
            height={z.h}
            rx="1"
            fill={z.color}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.2"
          />
          <text
            x={z.x + z.w / 2}
            y={z.y + 3.5}
            textAnchor="middle"
            fill="rgba(255,255,255,0.35)"
            fontSize="2.2"
            fontFamily="Moscow Sans, system-ui, sans-serif"
          >
            {z.label}
          </text>
          <text
            x={z.x + z.w / 2}
            y={z.y + 6}
            textAnchor="middle"
            fill="rgba(77,143,255,0.55)"
            fontSize="1.8"
            fontFamily="Moscow Sans, system-ui, sans-serif"
          >
            {z.floor} этаж
          </text>
        </g>
      ))}

      {/* Corridors */}
      <path d="M46 18 L46 72" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 46 L74 46" stroke="rgba(255,255,255,0.06)" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 58 L46 58" stroke="rgba(77,143,255,0.15)" strokeWidth="1.2" strokeDasharray="1 0.8" />

      {/* Escalators */}
      <g opacity="0.5">
        <rect x="22" y="40" width="5" height="8" rx="0.5" fill="rgba(77,143,255,0.2)" stroke="rgba(77,143,255,0.4)" strokeWidth="0.2" />
        <text x="24.5" y="45" textAnchor="middle" fill="rgba(77,143,255,0.7)" fontSize="1.6">↕</text>
        <rect x="74" y="48" width="5" height="8" rx="0.5" fill="rgba(77,143,255,0.2)" stroke="rgba(77,143,255,0.4)" strokeWidth="0.2" />
        <text x="76.5" y="53" textAnchor="middle" fill="rgba(77,143,255,0.7)" fontSize="1.6">↕</text>
      </g>

      {/* Platform direction */}
      <path d="M4 76 L96 76" stroke="rgba(232,197,106,0.25)" strokeWidth="0.5" />
      <text x="50" y="78.5" textAnchor="middle" fill="rgba(232,197,106,0.45)" fontSize="1.8" fontFamily="Moscow Sans, system-ui, sans-serif">
        Платформы →
      </text>

      {/* Compass */}
      <g transform="translate(90, 8)">
        <circle r="3" fill="rgba(10,16,28,0.6)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.2" />
        <text y="0.8" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="2.2" fontWeight="300">С</text>
      </g>
    </svg>
  );
}
