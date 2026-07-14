"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ALL_TRAINS,
  TYPE_LABELS,
  filterTrains,
  type TransportFilter,
  type TrainEntry,
} from "@/lib/data/transport";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/hooks/use-mounted";

function LiveClock() {
  const mounted = useMounted();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }));
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="mt-1 font-mono text-xs text-accent">
      {mounted ? time : "--:--"}
      <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
    </p>
  );
}

export function LiveBoard({
  filter,
  activeRouteId,
  activeTrainId,
  onTrainHover,
  onTrainSelect,
}: {
  filter: TransportFilter;
  activeRouteId: string | null;
  activeTrainId: string | null;
  onTrainHover: (train: TrainEntry | null) => void;
  onTrainSelect: (train: TrainEntry) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const trains = filterTrains(ALL_TRAINS, filter);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const check = () => setCanScroll(el.scrollHeight > el.clientHeight + 2);
    check();

    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [trains.length, filter]);

  return (
    <div className="glass-strong flex h-[280px] flex-col overflow-hidden rounded-3xl">
      <div className="shrink-0 border-b border-glass-border px-5 py-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-text-dim uppercase">Цифровое табло</p>
            <LiveClock />
          </div>
          <span className="text-[10px] text-text-dim">{trains.length} рейсов</span>
        </div>

        <div className="board-row mt-3 grid grid-cols-[3.5rem_1fr_1.2fr_2.5rem_1fr_5.5rem] gap-2 text-[9px] tracking-[0.15em] text-text-dim uppercase">
          <span>Время</span>
          <span>Поезд</span>
          <span>Направление</span>
          <span>Пл.</span>
          <span>Статус</span>
          <span>Тип</span>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={listRef}
          className="board-scroll h-full divide-y divide-glass-border overflow-y-auto overscroll-contain"
          data-lenis-prevent
          tabIndex={0}
          role="list"
          aria-label="Список рейсов"
        >
          {trains.map((train, i) => {
            const isRouteActive = activeRouteId === train.routeId;
            const isTrainActive = activeTrainId === train.id;
            const isActive = isRouteActive || isTrainActive;

            return (
              <motion.div
                key={train.id}
                role="listitem"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.4 }}
                onMouseEnter={() => onTrainHover(train)}
                onMouseLeave={() => onTrainHover(null)}
                onClick={() => onTrainSelect(train)}
                className={cn(
                  "board-row grid cursor-pointer grid-cols-[3.5rem_1fr_1.2fr_2.5rem_1fr_5.5rem] gap-2 px-5 py-3 text-xs transition-all",
                  isActive && "board-row--active",
                  isTrainActive && "board-row--highlight",
                )}
              >
                <span className="font-mono text-sm text-accent">{train.time}</span>
                <span className="truncate text-text-muted">{train.train}</span>
                <span className="truncate font-light">{train.dest}</span>
                <span className="text-text-dim">{train.platform}</span>
                <span className={cn("truncate", train.onTime ? "text-success" : "text-warning")}>
                  {train.status}
                </span>
                <span className="truncate text-[10px] text-text-dim">{TYPE_LABELS[train.type]}</span>
              </motion.div>
            );
          })}
        </div>

        {canScroll && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-10 items-end justify-center bg-gradient-to-t from-void-deep/90 to-transparent pb-1"
            aria-hidden
          >
            <span className="text-[9px] tracking-[0.2em] text-text-dim uppercase">
              ↓ Прокрутите список
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
