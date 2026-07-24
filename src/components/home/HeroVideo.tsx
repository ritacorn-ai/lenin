/**
 * Hero: Figma prototype video, full-bleed, without end-title overlay text.
 */
export function HeroVideo() {
  return (
    <section
      id="hero"
      className="relative h-svh w-full overflow-hidden bg-[#000B1E]"
      aria-label="Видео-заставка"
    >
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero/station-facade.jpg"
        >
          <source src="/assets/video/hero-5s.mp4" type="video/mp4" />
        </video>
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000B1E]/20 via-transparent to-[#000B1E]"
        aria-hidden
      />

      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/50 to-white/10" />
        <span className="text-[10px] tracking-[0.35em] text-white/60 uppercase">Листайте дальше</span>
      </div>
    </section>
  );
}
