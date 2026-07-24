import { useState } from "react";
import { SERVICES } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const SERVICE_IMAGES = [
  "/assets/history/2013-interior.jpg",
  "/assets/history/2026-facade.jpg",
  "/assets/history/1970-komsomolskaya.jpg",
  "/assets/history/1931-red-arrow.jpg",
  "/assets/history/1924-kalanchevka.jpg",
  "/assets/history/nicholas-i-arrival-1851.jpg",
];

export function ServicesPage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = SERVICES.find((s) => s.id === activeId) ?? null;

  return (
    <div className="relative min-h-svh bg-[#000B1E] px-8 py-16 md:px-16 lg:px-24">
      <p className="text-[11px] tracking-[0.35em] text-white/45 uppercase">Пассажирам</p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-light text-white">Сервисы</h1>
      <p className="mt-4 max-w-2xl text-white/55">
        Залы ожидания, бизнес-зал, камеры хранения и&nbsp;другие сервисы обновлённого вокзала.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.slice(0, 9).map((service, i) => (
          <button
            key={service.id}
            type="button"
            onClick={() => setActiveId(service.id)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 text-left"
          >
            <img
              src={SERVICE_IMAGES[i % SERVICE_IMAGES.length]}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000B1E] via-[#000B1E]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[10px] tracking-[0.25em] text-white/45 uppercase">{service.floor}</p>
              <p className="mt-1 text-lg font-light text-white">{service.title}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#000B1E]/75 p-6 backdrop-blur-md"
          role="dialog"
          aria-modal
          aria-label={active.title}
          onClick={() => setActiveId(null)}
        >
          <div
            className={cn(
              "relative grid w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/15 bg-[#07122A] md:grid-cols-2",
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={SERVICE_IMAGES[SERVICES.findIndex((s) => s.id === active.id) % SERVICE_IMAGES.length]}
              alt=""
              className="h-56 w-full object-cover md:h-full"
            />
            <div className="p-8">
              <p className="text-[11px] tracking-[0.3em] text-white/40 uppercase">{active.floor}</p>
              <h2 className="mt-2 text-2xl font-light text-white">{active.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{active.description}</p>
              <ul className="mt-5 space-y-2">
                {active.features.map((f) => (
                  <li key={f} className="text-sm text-white/75">
                    — {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="mt-8 rounded-full border border-white/25 px-5 py-2 text-sm text-white/80 hover:bg-white/10"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
