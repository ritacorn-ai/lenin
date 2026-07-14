"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { QUICK_NAV } from "@/lib/data/content";
import { useScene } from "@/providers/SceneProvider";
import { useMagnetic } from "@/lib/hooks/use-magnetic";
import { cn } from "@/lib/utils";

export function QuickNavPills() {
  const { heroProgress } = useScene();
  const visible = heroProgress > 0.2 && heroProgress < 0.78;

  return (
    <motion.nav
      className="absolute bottom-[14%] left-0 right-0 z-20 flex flex-wrap justify-center gap-2.5 px-6"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Quick navigation"
    >
      {QUICK_NAV.map((item, i) => (
        <QuickNavPill key={item.id} item={item} index={i} visible={visible} />
      ))}
    </motion.nav>
  );
}

function QuickNavPill({
  item,
  index,
  visible,
}: {
  item: (typeof QUICK_NAV)[number];
  index: number;
  visible: boolean;
}) {
  const ref = useMagnetic<HTMLAnchorElement>(0.3);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 30, rotate: -5 }}
      animate={
        visible
          ? { opacity: 1, scale: 1, y: 0, rotate: 0 }
          : { opacity: 0, scale: 0.5, y: 30, rotate: -5 }
      }
      transition={{
        delay: index * 0.05,
        duration: 0.55,
        ease: [0.34, 1.56, 0.64, 1],
      }}
    >
      <Link
        ref={ref}
        href={item.href}
        className={cn(
          "glass group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5",
          "text-xs tracking-wide text-text/80 transition-all duration-300",
          "hover:bg-white/10 hover:text-white hover:shadow-[0_0_30px_rgba(77,143,255,0.15)]",
        )}
      >
        <span className="text-base transition-transform group-hover:scale-110" aria-hidden>
          {item.emoji}
        </span>
        <span className="font-light">{item.label}</span>
      </Link>
    </motion.div>
  );
}
