"use client";

import { useMagnetic } from "@/lib/hooks/use-magnetic";
import { Button } from "@/components/ui/button";

export function ContactsSection() {
  const ctaRef = useMagnetic<HTMLButtonElement>(0.35);

  return (
    <section
      id="contacts"
      className="section-pad relative overflow-hidden bg-void-deep noise-overlay"
      aria-label="Контакты"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(77,143,255,0.05)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.4em] text-accent uppercase">Центр управления</p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extralight tracking-tight text-gradient">
              Как добраться
            </h2>

            <div className="mt-8 space-y-4 text-text-muted">
              <p className="text-lg text-white">Комсомольская площадь, 3</p>
              <p>Метро «Комсомольская» — кольцевая и красная линии</p>
              <a href="tel:+74955395454" className="block text-2xl font-light text-accent hover:underline">
                +7 495 539-54-54
              </a>
              <p className="text-sm">Круглосуточно · Инфостойка 24/7</p>
            </div>

            <Button ref={ctaRef} size="lg" className="mt-10">
              Построить маршрут
            </Button>
          </div>

          <div className="glass-strong relative aspect-square overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-[420px]">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(77,143,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(77,143,255,0.12) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="h-7 w-7 rounded-full bg-accent shadow-[0_0_40px_rgba(77,143,255,0.7)]" />
                <div className="absolute inset-0 animate-ping rounded-full bg-accent/25" />
              </div>
              <p className="mt-4 text-center text-xs font-light text-white">Ленинградский вокзал</p>
            </div>

            {[
              { x1: "50%", y1: "50%", x2: "22%", y2: "28%", color: "#4d8fff" },
              { x1: "50%", y1: "50%", x2: "78%", y2: "22%", color: "#e8c56a" },
              { x1: "50%", y1: "50%", x2: "28%", y2: "72%", color: "#34d399" },
              { x1: "50%", y1: "50%", x2: "82%", y2: "68%", color: "#4d8fff" },
            ].map((route, i) => (
              <svg key={i} className="absolute inset-0 h-full w-full">
                <line
                  x1={route.x1}
                  y1={route.y1}
                  x2={route.x2}
                  y2={route.y2}
                  stroke={route.color}
                  strokeWidth="1"
                  strokeOpacity="0.35"
                  strokeDasharray="6 4"
                />
              </svg>
            ))}

            {[
              { label: "Метро", x: "34%", y: "58%" },
              { label: "Казанский вокзал", x: "72%", y: "42%" },
              { label: "Ярославский вокзал", x: "24%", y: "32%" },
              { label: "Аэроэкспресс", x: "62%", y: "68%" },
            ].map((node) => (
              <div
                key={node.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: node.x, top: node.y }}
              >
                <div className="h-2 w-2 rounded-full bg-white/60 shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
                <p className="mt-1.5 text-[10px] text-text-dim whitespace-nowrap">{node.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="relative mt-24 border-t border-glass-border pt-8 text-center text-xs text-text-dim">
        <p>Ленинградский вокзал · Москва · 2026</p>
        <p className="mt-2">Концепт цифрового опыта</p>
      </footer>
    </section>
  );
}
