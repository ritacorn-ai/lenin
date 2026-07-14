"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "#transport", label: "Расписание" },
  { href: "#floors", label: "Схема" },
  { href: "#services", label: "Сервисы" },
  { href: "#history", label: "История" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled ? "glass py-3" : "bg-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Link href="#hero" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-xs font-bold tracking-wider text-accent">
              ЛВ
            </div>
            <span className="hidden text-sm font-light tracking-wide text-white/90 sm:block group-hover:text-white">
              Ленинградский вокзал
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Навигация">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[10px] tracking-[0.15em] text-text-muted uppercase transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <a href="tel:+74955395454">539-54-54</a>
            </Button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="glass flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-label="Меню"
              aria-expanded={menuOpen}
            >
              <span className="flex flex-col gap-1">
                <i className="block h-px w-4 bg-white" />
                <i className="block h-px w-4 bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-void/95 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col items-center gap-8">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-light text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
