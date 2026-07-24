import { useMemo, useState } from "react";
import { FLOOR_DATA, FLOOR_META, ZONE_KIND_COLORS } from "@/lib/three/floor-data";
import { cn } from "@/lib/utils";

export function SchemePage() {
  const [floorId, setFloorId] = useState("1");
  const floor = FLOOR_DATA[floorId] ?? FLOOR_DATA["1"];
  const meta = FLOOR_META.find((f) => f.id === floorId) ?? FLOOR_META[1];

  const zones = useMemo(() => floor.zones.filter((z) => z.type !== "structure"), [floor]);

  return (
    <div className="min-h-svh bg-[#000B1E] px-8 py-16 md:px-16 lg:px-24">
      <p className="text-[11px] tracking-[0.35em] text-white/45 uppercase">Навигация</p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-light text-white">Схема вокзала</h1>
      <p className="mt-4 max-w-2xl text-white/55">
        Выберите этаж, чтобы увидеть зоны ожидания, сервисы и&nbsp;коммерческие пространства.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        {FLOOR_META.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFloorId(f.id)}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full border text-sm transition-colors",
              floorId === f.id
                ? "border-white bg-white text-[#000B1E]"
                : "border-white/20 text-white/60 hover:border-white/40 hover:text-white",
            )}
            aria-pressed={floorId === f.id}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-2 text-sm text-white/45">
          {meta.label} этаж — {meta.title.toLowerCase()}
        </span>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] border border-white/10 bg-[#07122A]">
          <svg viewBox="0 0 100 70" className="h-full w-full p-6" aria-hidden>
            <rect
              x={(100 - floor.slab.w * 5) / 2}
              y={(70 - floor.slab.d * 5) / 2}
              width={floor.slab.w * 5}
              height={floor.slab.d * 5}
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.4"
              rx="1"
            />
            {zones.map((zone) => {
              const cx = 50 + zone.x * 4.2;
              const cy = 35 + zone.z * 4.2;
              const w = Math.max(4, zone.w * 4.2);
              const h = Math.max(3, zone.d * 4.2);
              return (
                <g key={`${zone.name}-${cx}-${cy}`}>
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2}
                    width={w}
                    height={h}
                    rx="0.8"
                    fill={ZONE_KIND_COLORS[zone.icon] ?? ZONE_KIND_COLORS.default}
                    fillOpacity="0.35"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="0.25"
                  />
                  <circle cx={cx} cy={cy} r="0.7" fill="white" fillOpacity="0.8" />
                </g>
              );
            })}
          </svg>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.25em] text-white/40 uppercase">На этом уровне</p>
          <ul className="mt-5 space-y-3">
            {zones.map((zone) => (
              <li
                key={`${zone.name}-${zone.x}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <p className="text-sm text-white">{zone.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/45">{zone.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
