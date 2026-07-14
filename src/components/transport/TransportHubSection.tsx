"use client";

import { useMemo, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { RailwayMap } from "@/components/transport/RailwayMap";
import { LiveBoard } from "@/components/transport/LiveBoard";
import {
  ALL_TRAINS,
  type TransportFilter,
  type TrainEntry,
} from "@/lib/data/transport";
import { cn } from "@/lib/utils";

const FILTERS: { id: TransportFilter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "long-distance", label: "Дальние" },
  { id: "suburban", label: "Пригород" },
  { id: "high-speed", label: "Скоростные" },
  { id: "departures", label: "Отправления" },
  { id: "arrivals", label: "Прибытия" },
];

export function TransportHubSection() {
  const [filter, setFilter] = useState<TransportFilter>("all");
  const [activeRouteId, setActiveRouteId] = useState<string | null>(null);
  const [activeDest, setActiveDest] = useState<string | null>(null);
  const [activeTrainId, setActiveTrainId] = useState<string | null>(null);

  const highlightedRoutes = useMemo(() => {
    const set = new Set<string>();
    if (activeRouteId) set.add(activeRouteId);
    if (activeTrainId) {
      const train = ALL_TRAINS.find((t) => t.id === activeTrainId);
      if (train) set.add(train.routeId);
    }
    return set;
  }, [activeRouteId, activeTrainId]);

  const handleRouteHover = useCallback((routeId: string | null, dest: string | null) => {
    setActiveRouteId(routeId);
    setActiveDest(dest);
    if (!routeId) setActiveTrainId(null);
  }, []);

  const handleTrainHover = useCallback((train: TrainEntry | null) => {
    if (train) {
      setActiveTrainId(train.id);
      setActiveRouteId(train.routeId);
      setActiveDest(train.dest);
    } else {
      setActiveTrainId(null);
      if (!activeRouteId) setActiveDest(null);
    }
  }, [activeRouteId]);

  const handleTrainSelect = useCallback((train: TrainEntry) => {
    setActiveTrainId(train.id);
    setActiveRouteId(train.routeId);
    setActiveDest(train.dest);
  }, []);

  const handleRouteSelect = useCallback((routeId: string, dest: string) => {
    setActiveRouteId(routeId);
    setActiveDest(dest);
  }, []);

  return (
    <section
      id="transport"
      className="section-pad relative overflow-hidden volumetric-bg noise-overlay"
      aria-label="Направления и расписание"
    >
      <div className="relative mx-auto max-w-[1400px]">
        <header className="mb-8">
          <p className="mb-2 text-[10px] tracking-[0.4em] text-accent uppercase">Транспортный центр</p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-extralight tracking-tight text-gradient">
            Направления и расписание
          </h2>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            Живая сеть маршрутов. Наведите на направление или рейс — карта и табло синхронизируются.
          </p>
        </header>

        <div className="mb-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "filter-pill glass rounded-full px-4 py-2 text-xs tracking-wide",
                filter === f.id ? "filter-pill--active" : "text-text-muted hover:text-white",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid items-start gap-5 lg:grid-cols-2">
          <RailwayMap
            activeRouteId={activeRouteId}
            activeDest={activeDest}
            onRouteHover={handleRouteHover}
            onRouteSelect={handleRouteSelect}
            highlightedRoutes={highlightedRoutes}
          />
          <LiveBoard
            filter={filter}
            activeRouteId={activeRouteId}
            activeTrainId={activeTrainId}
            onTrainHover={handleTrainHover}
            onTrainSelect={handleTrainSelect}
          />
        </motion.div>
      </div>
    </section>
  );
}
