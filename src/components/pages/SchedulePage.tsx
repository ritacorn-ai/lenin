import { useMemo, useState } from "react";
import { ALL_TRAINS, TYPE_LABELS, type TrainDirection } from "@/lib/data/transport";
import { cn } from "@/lib/utils";

export function SchedulePage() {
  const [direction, setDirection] = useState<TrainDirection>("departure");

  const rows = useMemo(
    () => ALL_TRAINS.filter((t) => t.direction === direction).slice(0, 12),
    [direction],
  );

  return (
    <div className="min-h-svh bg-[#000B1E] px-8 py-16 md:px-16 lg:px-24">
      <p className="text-[11px] tracking-[0.35em] text-white/45 uppercase">Транспорт</p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-light text-white">
        Расписание и направления
      </h1>
      <p className="mt-4 max-w-2xl text-white/55">
        Отправления и&nbsp;прибытия дальних, пригородных и&nbsp;скоростных поездов Ленинградского
        вокзала.
      </p>

      <div className="mt-10 flex gap-3">
        {(
          [
            ["departure", "Отправление"],
            ["arrival", "Прибытие"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setDirection(id)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm transition-colors",
              direction === id
                ? "border-white/40 bg-white/10 text-white"
                : "border-white/15 text-white/50 hover:text-white",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
        <div className="grid grid-cols-[80px_1fr_140px_90px_1fr] gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3 text-[11px] tracking-[0.2em] text-white/40 uppercase">
          <span>Время</span>
          <span>Направление</span>
          <span>Поезд</span>
          <span>Путь</span>
          <span>Статус</span>
        </div>
        <ul>
          {rows.map((train) => (
            <li
              key={train.id}
              className="grid grid-cols-[80px_1fr_140px_90px_1fr] gap-3 border-b border-white/5 px-5 py-4 text-sm text-white/80 last:border-b-0 hover:bg-white/[0.03]"
            >
              <span className="tabular-nums text-white">{train.time}</span>
              <span>{train.dest}</span>
              <span className="text-white/55">{train.train}</span>
              <span className="tabular-nums">{train.platform}</span>
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    train.onTime ? "bg-emerald-400" : "bg-amber-400",
                  )}
                />
                <span className="text-white/55">
                  {train.status}
                  <span className="ml-2 text-white/30">· {TYPE_LABELS[train.type]}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
