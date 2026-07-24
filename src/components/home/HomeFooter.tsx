import { FOOTER } from "@/lib/data/home";

export function HomeFooter() {
  return (
    <footer
      className="center-bleed border-t border-white/10 bg-[#00296F] px-8 py-20 md:px-16"
      aria-label="Контакты"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <img
          src="/assets/brand/station-pictogram.png"
          alt="Ленинградский вокзал"
          width={279}
          height={209}
          className="h-auto w-[min(279px,72vw)] select-none"
          draggable={false}
        />

        <div className="space-y-2 text-sm text-white/90 md:text-[15px]">
          <p>{FOOTER.address}</p>
          <p>
            <a href={`tel:${FOOTER.phone.replace(/\s/g, "")}`} className="hover:text-white">
              {FOOTER.phone}
            </a>
            <span className="text-white/45"> | </span>
            <span>{FOOTER.phoneMobile}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          {FOOTER.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-label={link.label}
              className="transition-opacity hover:opacity-80"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
            >
              <img src={link.icon} alt="" width={40} height={40} className="h-10 w-10" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
