"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from "@/lib/data/services";
import { useTilt } from "@/lib/hooks/use-tilt";
import { cn } from "@/lib/utils";

export function ServicesExperience() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "all">("all");
  const filtered =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="section-pad relative scroll-mt-24 overflow-hidden bg-void noise-overlay"
      aria-label="Инфраструктура и сервисы"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(77,143,255,0.06)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl">
        <header className="mb-12">
          <p className="mb-3 text-[10px] tracking-[0.4em] text-accent uppercase">Инфраструктура</p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight tracking-tight text-gradient">
            Экосистема сервисов
          </h2>
          <p className="mt-3 max-w-xl text-sm text-text-muted">
            Ожидание, семья, доступность, билеты и бизнес — вся пассажирская инфраструктура вокзала.
          </p>
        </header>

        <div className="mb-10 flex flex-wrap gap-2">
          <CategoryPill label="Все" active={activeCategory === "all"} onClick={() => setActiveCategory("all")} />
          {SERVICE_CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.id}
              label={cat.label}
              active={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            />
          ))}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: "1200px" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((service, i) => (
              <ServiceModule key={service.id} service={service} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "filter-pill glass rounded-full px-4 py-2 text-xs tracking-wide",
        active ? "filter-pill--active" : "text-text-muted hover:text-white",
      )}
    >
      {label}
    </button>
  );
}

function ServiceModule({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const tiltRef = useTilt<HTMLDivElement>(12);
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.88, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ transform: index % 3 === 1 ? "translateY(1.5rem)" : undefined }}
    >
      <div
        ref={tiltRef}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className={cn(
          "glass-strong group relative cursor-pointer overflow-hidden rounded-2xl p-7",
          "transition-all duration-500",
          expanded && "ring-1 ring-accent/30 shadow-[0_0_60px_rgba(77,143,255,0.12)]",
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className={cn(
            "pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500",
            expanded ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-gold/5 transition-opacity duration-500",
            expanded ? "opacity-100" : "opacity-0",
          )}
        />

        <p className="mb-2 text-[10px] tracking-[0.2em] text-accent uppercase">{service.floor}</p>
        <h3 className="mb-3 text-xl font-light">{service.title}</h3>
        <p className="text-sm leading-relaxed text-text-muted">{service.description}</p>

        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-5 space-y-2.5 border-t border-glass-border pt-5"
            >
              {service.features.map((f) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-xs text-text-muted"
                >
                  <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_6px_rgba(77,143,255,0.6)]" />
                  {f}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
