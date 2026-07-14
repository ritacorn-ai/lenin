"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RETAIL_NODES } from "@/lib/data/retail";
import { RetailFloorPlan } from "@/components/retail/RetailFloorPlan";

const CATEGORY_LABELS: Record<string, string> = {
  cafe: "Кафе",
  restaurant: "Ресторан",
  shop: "Магазин",
  pharmacy: "Аптека",
  bank: "Банк",
};

const CATEGORY_COLORS: Record<string, string> = {
  cafe: "#e8c56a",
  restaurant: "#f87171",
  shop: "#4d8fff",
  pharmacy: "#34d399",
  bank: "#8b95a8",
};

const LEGEND = [
  { key: "cafe", label: "Кафе" },
  { key: "restaurant", label: "Ресторан" },
  { key: "shop", label: "Магазин" },
  { key: "pharmacy", label: "Аптека" },
  { key: "bank", label: "Банк" },
];

export function RetailEcosystem() {
  const [active, setActive] = useState<string | null>(null);
  const node = RETAIL_NODES.find((n) => n.id === active);

  return (
    <section
      id="retail"
      className="section-pad relative scroll-mt-24 overflow-hidden volumetric-bg noise-overlay"
      aria-label="Где поесть"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12">
          <p className="mb-3 text-[10px] tracking-[0.4em] text-accent uppercase">Питание и ритейл</p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight tracking-tight text-gradient">
            Где поесть и что купить
          </h2>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            Интерактивная схема 1 и −1 этажей. Наведите на точку — откроется карточка заведения.
          </p>
        </header>

        <div className="glass-strong relative aspect-[16/10] overflow-hidden rounded-3xl md:aspect-[21/10]">
          <RetailFloorPlan />

          <div className="absolute left-5 top-5 z-10 flex flex-wrap gap-2">
            {LEGEND.map((item) => (
              <span
                key={item.key}
                className="glass flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] tracking-wide text-text-muted"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: CATEGORY_COLORS[item.key] }}
                />
                {item.label}
              </span>
            ))}
          </div>

          <div className="absolute right-5 top-5 z-10 glass rounded-xl px-4 py-2 text-[10px] tracking-wide text-text-dim">
            <span className="text-accent">1 этаж</span>
            <span className="mx-2 opacity-30">|</span>
            <span>−1 Галерея B2</span>
          </div>

          {RETAIL_NODES.map((n) => (
            <button
              key={n.id}
              className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              onMouseEnter={() => setActive(n.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(n.id)}
              onBlur={() => setActive(null)}
              aria-label={n.name}
            >
              <motion.div
                className="relative flex flex-col items-center"
                animate={{ scale: active === n.id ? 1.15 : 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="relative flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white/20"
                  style={{
                    background: CATEGORY_COLORS[n.category],
                    boxShadow: `0 0 ${active === n.id ? 28 : 12}px ${CATEGORY_COLORS[n.category]}`,
                  }}
                >
                  <span className="text-[8px] font-medium text-void">
                    {n.name.charAt(0)}
                  </span>
                </div>

                <span
                  className={`mt-1.5 max-w-[88px] truncate rounded-md px-2 py-0.5 text-[9px] tracking-wide transition-all ${
                    active === n.id
                      ? "bg-white/12 text-white"
                      : "text-text-dim opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {n.name}
                </span>

                {active === n.id && (
                  <motion.div
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{ scale: [1, 2.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-0 h-5 w-5 rounded-full border border-white/30"
                  />
                )}
              </motion.div>
            </button>
          ))}

          <AnimatePresence>
            {node && (
              <motion.div
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-5 left-5 right-5 z-30 max-w-md glass-strong rounded-2xl p-6 md:right-auto"
              >
                <p className="text-[10px] tracking-[0.2em] text-accent uppercase">
                  {CATEGORY_LABELS[node.category]}
                </p>
                <p className="mt-2 text-xl font-light">{node.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{node.description}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-text-dim">
                  <span>Этаж {node.floor}</span>
                  <span>{node.location}</span>
                  <span className="text-gold">{node.hours}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
