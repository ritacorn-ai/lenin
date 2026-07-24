/** Graphic rails under the train path (fade handled by parent mask). */
export function HistoryRails({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 600"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {Array.from({ length: 28 }).map((_, i) => {
        const y = 12 + i * 21;
        return (
          <rect
            key={i}
            x="6"
            y={y}
            width="36"
            height="4"
            rx="1"
            fill="rgba(148,163,184,0.32)"
          />
        );
      })}
      <rect x="12" y="0" width="3" height="600" rx="1.5" fill="rgba(186,198,214,0.6)" />
      <rect x="12.5" y="0" width="1" height="600" fill="rgba(255,255,255,0.4)" />
      <rect x="33" y="0" width="3" height="600" rx="1.5" fill="rgba(186,198,214,0.6)" />
      <rect x="33.5" y="0" width="1" height="600" fill="rgba(255,255,255,0.4)" />
    </svg>
  );
}
