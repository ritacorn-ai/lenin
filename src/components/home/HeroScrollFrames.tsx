import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/motion/gsap-setup";
import { INTRO_LINES, INTRO_TEXT } from "@/lib/data/home";

/** Generated from тест 4.mp4 + fade-to-black tail — see frames/manifest.json */
const FRAME_COUNT = 154;
/** First fade-to-black frame (1-based file index) */
const FADE_FROM = 125;
const FRAME_PAD = 4;
/** Scroll distance (in viewports) for the frame scrub + title fade */
const FRAME_SCROLL_VH = 2.8;
/** Scroll distance for intro line-fill on the same dark frame */
const INTRO_SCROLL_VH = 1;

function frameSrc(index: number) {
  const n = String(index + 1).padStart(FRAME_PAD, "0");
  return `/assets/hero/frames/frame-${n}.jpg`;
}

/**
 * Hero sequence → fade to black → H1 out → intro line-fill on the same dark screen.
 */
export function HeroScrollFrames() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLHeadingElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = [];
    let loaded = 0;

    const bump = () => {
      loaded += 1;
      if (!cancelled) {
        setLoadProgress(loaded / FRAME_COUNT);
        if (loaded >= FRAME_COUNT) {
          imagesRef.current = images;
          setReady(true);
        }
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(i);
      img.onload = bump;
      img.onerror = bump;
      images[i] = img;
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img?.complete || !img.naturalWidth) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const ir = img.naturalWidth / img.naturalHeight;
    const cr = w / h;
    let dw = w;
    let dh = h;
    let dx = 0;
    let dy = 0;
    if (ir > cr) {
      dw = h * ir;
      dx = (w - dw) / 2;
    } else {
      dh = w / ir;
      dy = (h - dh) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
    frameRef.current = index;
  };

  useLayoutEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    const title = titleRef.current;
    const intro = introRef.current;
    const hint = hintRef.current;
    if (!section) return;

    const fills = fillRefs.current.filter(Boolean) as HTMLSpanElement[];

    const setLineProgress = (progress: number) => {
      const n = fills.length;
      if (!n) return;
      fills.forEach((fill, i) => {
        const start = i / n;
        const end = (i + 1) / n;
        let local = 0;
        if (progress >= end) local = 1;
        else if (progress > start) local = (progress - start) / (end - start);
        fill.style.clipPath = `inset(0 ${(1 - local) * 100}% 0 0)`;
      });
    };

    registerGsap();
    drawFrame(0);
    if (title) gsap.set(title, { opacity: 1 });
    if (intro) gsap.set(intro, { opacity: 0 });
    if (hint) gsap.set(hint, { opacity: 1 });
    setLineProgress(0);

    const onResize = () => drawFrame(frameRef.current);
    window.addEventListener("resize", onResize);

    const fadeStart = (FADE_FROM - 1) / (FRAME_COUNT - 1);
    const totalVh = FRAME_SCROLL_VH + INTRO_SCROLL_VH;
    const framePortion = FRAME_SCROLL_VH / totalVh;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * totalVh)}`,
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onUpdate: (self) => {
          const frameProgress = Math.min(1, self.progress / framePortion);
          const introProgress =
            self.progress <= framePortion
              ? 0
              : (self.progress - framePortion) / (1 - framePortion);

          const idx = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(frameProgress * (FRAME_COUNT - 1))),
          );
          if (idx !== frameRef.current) drawFrame(idx);

          // H1 fades on darkening frames; fully gone when frame phase ends
          if (title) {
            const t =
              frameProgress <= fadeStart
                ? 1
                : 1 - (frameProgress - fadeStart) / Math.max(1 - fadeStart, 0.0001);
            title.style.opacity = String(Math.max(0, Math.min(1, t)));
          }
          if (hint) {
            const t =
              frameProgress <= fadeStart
                ? 1
                : Math.max(
                    0,
                    1 -
                      (frameProgress - fadeStart) /
                        Math.max((1 - fadeStart) * 0.5, 0.0001),
                  );
            hint.style.opacity = String(t);
          }

          // Intro appears on the same dark screen as soon as H1 is gone
          if (intro) {
            intro.style.opacity = introProgress > 0 ? "1" : "0";
          }
          setLineProgress(introProgress);
        },
      });
    }, section);

    const notify = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      window.dispatchEvent(new CustomEvent("hero-pin-ready"));
    };
    requestAnimationFrame(notify);
    const timers = [200, 600, 1200].map((ms) => window.setTimeout(notify, ms));

    return () => {
      window.removeEventListener("resize", onResize);
      timers.forEach(clearTimeout);
      ctx.revert();
    };
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="center-bleed relative h-svh w-full overflow-hidden bg-[#000B1E]"
      aria-label="Видео-заставка"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {!ready && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#000B1E]">
          <div className="h-px w-40 overflow-hidden bg-white/10">
            <div
              className="h-full origin-left bg-white/70 transition-[width] duration-200"
              style={{ width: `${Math.round(loadProgress * 100)}%` }}
            />
          </div>
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Загрузка</span>
        </div>
      )}

      {/* Soft dim + backdrop blur under the H1 — softens scrolling frames */}
      <div
        ref={titleRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-center px-8"
      >
        <div className="relative inline-block">
          <div
            className="absolute top-1/2 left-1/2 h-[9.5rem] w-[min(92vw,46rem)] -translate-x-1/2 -translate-y-1/2 md:h-[11rem] md:w-[min(88vw,54rem)]"
            style={{
              backdropFilter: "blur(3px)",
              WebkitBackdropFilter: "blur(3px)",
              background:
                "radial-gradient(ellipse 100% 75% at center, rgba(0,11,30,0.30) 0%, rgba(0,11,30,0.12) 50%, transparent 80%)",
              maskImage:
                "radial-gradient(ellipse 100% 75% at center, black 0%, black 45%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 100% 75% at center, black 0%, black 45%, transparent 80%)",
            }}
            aria-hidden
          />
          <h1
            className="relative text-center font-light tracking-tight text-white"
            style={{ fontSize: "clamp(2.25rem, 6.5vw, 5.5rem)", lineHeight: 1.12 }}
          >
            <span className="block">Ленинградский вокзал</span>
            <span className="block">в&nbsp;Москве</span>
          </h1>
        </div>
      </div>

      <h2
        ref={introRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto w-full max-w-4xl -translate-y-1/2 px-8 text-center text-[clamp(1.15rem,2.6vw,2rem)] leading-[1.45] font-light tracking-tight opacity-0 md:px-16"
        aria-label="О вокзале"
      >
        <span className="sr-only">{INTRO_TEXT}</span>
        {INTRO_LINES.map((line, i) => (
          <span key={line} className="relative block" aria-hidden>
            <span className="text-white/25">{line}</span>
            <span
              ref={(el) => {
                fillRefs.current[i] = el;
              }}
              className="absolute inset-0 text-white will-change-[clip-path]"
              style={{ clipPath: "inset(0 100% 0 0)" }}
            >
              {line}
            </span>
          </span>
        ))}
      </h2>

      <div
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-[#000B1E]/15 via-transparent to-[#000B1E]/35"
        aria-hidden
      />

      <div
        ref={hintRef}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/50 to-white/10" />
        <span className="text-[10px] tracking-[0.35em] text-white/60 uppercase">Листайте дальше</span>
      </div>
    </section>
  );
}
