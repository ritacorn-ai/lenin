"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { cn } from "@/lib/utils";

export function FaqExperience() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="faq"
      className="section-pad relative overflow-hidden bg-surface"
      aria-label="Вопросы и ответы"
    >
      <div className="mx-auto max-w-4xl">
        <header className="mb-16 text-center">
          <p className="mb-3 text-xs tracking-[0.35em] text-accent uppercase">FAQ</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-light tracking-tight text-gradient">
            Спросите нас
          </h2>
        </header>

        <div className="relative min-h-[400px]">
          {/* Floating questions */}
          <div className="flex flex-wrap justify-center gap-4">
            {FAQ_ITEMS.map((item, i) => (
              <motion.button
                key={item.id}
                onClick={() => setActive(active === item.id ? null : item.id)}
                className={cn(
                  "glass rounded-2xl px-6 py-4 text-left text-sm transition-all",
                  active === item.id
                    ? "bg-accent/20 ring-1 ring-accent/40"
                    : "hover:bg-white/8",
                )}
                style={{
                  transform: `rotate(${(i % 3 - 1) * 2}deg)`,
                }}
                whileHover={{ scale: 1.03, rotate: 0 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.question}
              </motion.button>
            ))}
          </div>

          {/* Answer reveal */}
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 glass rounded-3xl p-8 text-center"
              >
                <p className="text-lg leading-relaxed text-text-muted">
                  {FAQ_ITEMS.find((f) => f.id === active)?.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
