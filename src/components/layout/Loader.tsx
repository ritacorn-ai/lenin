"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMounted } from "@/lib/hooks/use-mounted";

export function Loader() {
  const mounted = useMounted();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
          aria-hidden={!loading}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-xl font-light tracking-widest text-accent shadow-[0_0_60px_rgba(77,143,255,0.15)]"
            >
              ЛВ
            </motion.div>
            <p className="mb-4 text-[10px] tracking-[0.35em] text-text-dim uppercase">
              Ленинградский вокзал
            </p>
            <div className="loader-bar mx-auto h-px w-52 overflow-hidden bg-white/10">
              <span />
            </div>
            <motion.p
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-xs tracking-[0.4em] text-text-muted"
            >
              2026
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
