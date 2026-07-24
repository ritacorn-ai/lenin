import { FEATURE_CARDS, STACKING_INTRO } from "@/lib/data/home";

/**
 * Six feature cards that advance from bottom to top while scrolling (sticky stack).
 */
export function StackingCards() {
  return (
    <section className="center-bleed relative bg-[#000B1E]" aria-label="О вокзале">
      <div className="mx-auto max-w-6xl px-6 pb-4 pt-20 md:px-10">
        <h4 className="mx-auto max-w-3xl text-center text-[clamp(1rem,1.6vw,1.25rem)] font-normal leading-relaxed tracking-normal text-white/85">
          {STACKING_INTRO}
        </h4>
      </div>

      <div className="relative pb-[20vh]">
        {FEATURE_CARDS.map((card, index) => (
          <article
            key={card.id}
            className="sticky top-0 flex h-svh items-center justify-center px-6 py-10 md:px-10"
            style={{ zIndex: index + 1 }}
          >
            <div
              className="relative flex h-[min(52svh,420px)] w-full max-w-2xl overflow-hidden rounded-[20px] border border-white/10 bg-[#07122A] shadow-[0_28px_80px_rgba(0,0,0,0.5)]"
              style={{
                transform: `translateY(${index * 8}px) scale(${1 - (FEATURE_CARDS.length - 1 - index) * 0.01})`,
              }}
            >
              <div className="relative w-full md:w-[55%]">
                <img
                  src={card.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#07122A]/20 to-[#07122A] md:via-[#07122A]/55 md:to-[#07122A]" />
                {card.accent && (
                  <div className="absolute bottom-5 left-5 text-[clamp(2rem,5vw,3.5rem)] font-extralight text-white/90">
                    {card.accent}
                  </div>
                )}
              </div>

              <div className="relative z-10 flex w-full flex-col justify-center gap-3 bg-[#07122A] p-6 md:w-[45%] md:bg-transparent md:p-9">
                <p className="text-[10px] tracking-[0.3em] text-white/45 uppercase">{card.eyebrow}</p>
                <h3 className="text-[clamp(1.25rem,2.4vw,1.85rem)] font-light leading-tight text-white">
                  {card.title}
                </h3>
                <p className="max-w-sm text-[14px] leading-relaxed text-white/65">{card.description}</p>
                <p className="mt-3 text-[10px] tracking-[0.25em] text-white/35 uppercase">
                  {String(index + 1).padStart(2, "0")} / {String(FEATURE_CARDS.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
