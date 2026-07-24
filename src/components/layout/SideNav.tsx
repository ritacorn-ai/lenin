import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/navigation";
import { useNavigation } from "@/providers/NavigationProvider";

/**
 * Floating left nav from Figma (node 290-89939).
 * Transparent overlay, vertically centered on the viewport midline.
 * Active: 2× type, 100% opacity. Others: base size, 80% opacity.
 */
export function SideNav() {
  const { page, setPage } = useNavigation();

  return (
    <aside className="pointer-events-none fixed inset-y-0 left-0 z-50 w-[180px]" aria-label="Сквозное меню">
      <button
        type="button"
        onClick={() => setPage("home")}
        className="pointer-events-auto absolute top-6 left-5 flex items-center justify-center transition-opacity hover:opacity-80"
        aria-label="На главную"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-[9px] font-semibold tracking-[0.12em] text-white">
          ЛВ
        </span>
      </button>

      <nav
        className="pointer-events-auto absolute top-1/2 left-5 flex -translate-y-1/2 flex-col items-start gap-[30px]"
        aria-label="Разделы"
      >
        {NAV_ITEMS.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPage(item.id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "origin-left text-left font-light tracking-normal whitespace-nowrap text-white transition-[font-size,opacity] duration-300 ease-out",
                active
                  ? "text-[24px] leading-tight opacity-100"
                  : "text-[16px] leading-tight opacity-80 hover:opacity-100",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
