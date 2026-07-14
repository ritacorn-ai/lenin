"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ROUTE_NODES, ROUTE_PATHS, type RouteNode } from "@/lib/data/transport";

export function RailwayMap({
  activeRouteId,
  activeDest,
  onRouteHover,
  onRouteSelect,
  highlightedRoutes,
}: {
  activeRouteId: string | null;
  activeDest: string | null;
  onRouteHover: (routeId: string | null, dest: string | null) => void;
  onRouteSelect: (routeId: string, dest: string) => void;
  highlightedRoutes: Set<string>;
}) {
  const routes = Object.entries(ROUTE_PATHS);

  return (
    <div className="glass-strong relative h-[280px] overflow-hidden rounded-3xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[10px] tracking-[0.3em] text-text-dim uppercase">Карта маршрутов</p>
        <div className="flex gap-3 text-[9px] text-text-dim">
          <span className="flex items-center gap-1"><i className="inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Дальние</span>
          <span className="flex items-center gap-1"><i className="inline-block h-1.5 w-1.5 rounded-full bg-gold" /> Пригород</span>
        </div>
      </div>

      <svg viewBox="0 0 100 65" className="h-[calc(100%-2rem)] w-full" aria-label="Интерактивная карта маршрутов">
        <defs>
          <radialGradient id="hubPulse" cx="50%" cy="52%" r="35%">
            <stop offset="0%" stopColor="rgba(77,143,255,0.3)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="routeGlow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <circle cx="50" cy="52" r="30" fill="url(#hubPulse)" />

        {routes.map(([id, d]) => {
          const isActive = activeRouteId === id || highlightedRoutes.has(id);
          const node = ROUTE_NODES.find((n) => n.id === id);
          const color = node?.type === "suburban" ? "#e8c56a" : "#4d8fff";

          return (
            <g key={id}>
              <motion.path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={isActive ? 0.7 : 0.2}
                strokeOpacity={isActive ? 1 : 0.25}
                filter={isActive ? "url(#routeGlow)" : undefined}
                animate={{ strokeOpacity: isActive ? 1 : 0.25 }}
                transition={{ duration: 0.4 }}
              />
              {isActive && (
                <motion.circle
                  r="1.2"
                  fill="#fff"
                  style={{ offsetPath: `path('${d}')` }}
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: ["0%", "100%"] }}
                  transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
                />
              )}
            </g>
          );
        })}

        {ROUTE_NODES.map((node) => (
          <RouteNodeDot
            key={node.id}
            node={node}
            isActive={activeRouteId === node.id || activeDest === node.label}
            isHub={node.type === "hub"}
            onHover={onRouteHover}
            onSelect={onRouteSelect}
          />
        ))}
      </svg>

      <AnimatePresence>
        {activeDest && (
          <motion.div
            key={activeDest}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4"
          >
            <p className="text-[9px] tracking-[0.25em] text-accent uppercase">Направление</p>
            <p className="mt-1 text-lg font-light">{activeDest}</p>
            <p className="mt-1 text-[10px] text-text-muted">Ленинградский вокзал · Платформы 1–7</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RouteNodeDot({
  node,
  isActive,
  isHub,
  onHover,
  onSelect,
}: {
  node: RouteNode;
  isActive: boolean;
  isHub: boolean;
  onHover: (routeId: string | null, dest: string | null) => void;
  onSelect: (routeId: string, dest: string) => void;
}) {
  if (isHub) {
    return (
      <g>
        <circle cx={node.x} cy={node.y} r="3" fill="#4d8fff" opacity="0.3" />
        <circle cx={node.x} cy={node.y} r="1.8" fill="#4d8fff" />
        <text x={node.x} y={node.y - 4} textAnchor="middle" fill="white" fontSize="2.8" fontWeight="300">
          {node.label}
        </text>
      </g>
    );
  }

  const color = node.type === "suburban" ? "#e8c56a" : "#4d8fff";

  return (
    <g
      className="cursor-pointer"
      onMouseEnter={() => onHover(node.id, node.label)}
      onMouseLeave={() => onHover(null, null)}
      onClick={() => onSelect(node.id, node.label)}
    >
      <circle
        cx={node.x}
        cy={node.y}
        r={isActive ? 2.2 : 1.3}
        fill={color}
        opacity={isActive ? 1 : 0.6}
      />
      {(isActive || node.type === "long") && (
        <text
          x={node.x}
          y={node.y - 2.5}
          textAnchor="middle"
          fill={isActive ? "#fff" : "rgba(255,255,255,0.5)"}
          fontSize={isActive ? 2.4 : 1.8}
        >
          {node.label}
        </text>
      )}
    </g>
  );
}
