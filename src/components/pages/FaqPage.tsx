import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { cn } from "@/lib/utils";

export function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="min-h-svh bg-[#000B1E] px-8 py-16 md:px-16 lg:px-24">
      <p className="text-[11px] tracking-[0.35em] text-white/45 uppercase">Помощь</p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-light text-white">Частые вопросы</h1>
      <p className="mt-4 max-w-2xl text-white/55">
        Ответы на&nbsp;вопросы о&nbsp;режиме работы, метро, парковке и&nbsp;сервисах вокзала.
      </p>

      <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/10 border-y border-white/10">
        {FAQ_ITEMS.map((item) => {
          const open = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left"
                aria-expanded={open}
              >
                <span className="text-lg font-light text-white md:text-xl">{item.question}</span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/70 transition-transform",
                    open && "rotate-45",
                  )}
                >
                  +
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-12 text-sm leading-relaxed text-white/55">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
