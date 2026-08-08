import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";
import { animate, useInView } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AbstractFrame } from "./AbstractFrame";

const EASE = [0.16, 1, 0.3, 1] as const;

export function BeforeAfter() {
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isDemoing, setIsDemoing] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const demoStarted = useRef(false);
  const inView = useInView(containerRef, { once: true, margin: "-15% 0px -15% 0px" });

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, pct)));
  }, []);

  // First time the section enters view, run a brief automatic sweep so the
  // slider reads as interactive before the user ever touches it.
  useEffect(() => {
    if (!inView || demoStarted.current) return;
    demoStarted.current = true;

    let cancelled = false;
    setIsDemoing(true);

    const run = async () => {
      const step = (from: number, to: number, duration: number) =>
        animate(from, to, {
          duration,
          ease: EASE,
          onUpdate: (v) => {
            if (!cancelled) setPercent(v);
          },
        });

      try {
        await step(50, 28, 0.85);
        if (cancelled) return;
        await step(28, 72, 1.05);
        if (cancelled) return;
        await step(72, 50, 0.8);
      } finally {
        if (!cancelled) setIsDemoing(false);
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [inView]);

  const stopDemo = () => {
    if (isDemoing) setIsDemoing(false);
    demoStarted.current = true;
  };

  const onPointerDown = (e: PointerEvent) => {
    stopDemo();
    dragging.current = true;
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
    setIsDragging(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    stopDemo();
    if (e.key === "ArrowLeft") setPercent((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPercent((p) => Math.min(100, p + 4));
    if (e.key === "Home") setPercent(0);
    if (e.key === "End") setPercent(100);
  };

  const isLive = isDragging || isDemoing;

  return (
    <section className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="The Transformation"
          title="FROM RAW TO REMARKABLE."
          description="Drag to compare. The same shot, before a single grade and after PHOSPHOR's color, grain and light treatment."
          className="mb-14"
        />

        <Reveal>
          <div
            ref={containerRef}
            className="group relative aspect-video w-full touch-none select-none overflow-hidden rounded-sm border border-ink-border shadow-elevate-lg"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            <div className="absolute inset-0">
              <AbstractFrame graded={false} className="grayscale-[0.3] contrast-[0.85] brightness-[0.85]" />
              <span className="absolute right-5 top-5 rounded-full bg-ink-950/70 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-paper-muted backdrop-blur-sm">
                Raw Footage
              </span>
            </div>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <AbstractFrame graded className="saturate-[1.15] contrast-[1.1]" />
              <span className="absolute left-5 top-5 rounded-full bg-phosphor px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-ink-950">
                Graded + FX
              </span>
            </div>

            {/* wide soft glow trailing the divider, most visible while live */}
            <div
              className="pointer-events-none absolute inset-y-0 z-[5] w-24 -translate-x-1/2 bg-phosphor/25 blur-2xl transition-opacity duration-500 ease-cinematic"
              style={{ left: `${percent}%`, opacity: isLive ? 0.9 : 0.35 }}
            />

            <div
              className="absolute inset-y-0 z-10 w-px bg-gradient-to-b from-transparent via-paper/90 to-transparent"
              style={{
                left: `${percent}%`,
                transition: isLive ? "none" : `left 260ms cubic-bezier(${EASE.join(",")})`,
                boxShadow: isLive ? "0 0 24px 1px rgba(79,226,255,0.55)" : "0 0 10px 0 rgba(79,226,255,0.25)",
              }}
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison slider"
                aria-valuenow={Math.round(percent)}
                aria-valuemin={0}
                aria-valuemax={100}
                onKeyDown={onKeyDown}
                className="absolute left-1/2 top-1/2 flex items-center justify-center rounded-full border border-white/30 bg-ink-950/80 text-paper backdrop-blur-md transition-[width,height,box-shadow,border-color] duration-300 ease-cinematic focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor"
                style={{
                  width: isDragging ? 52 : 44,
                  height: isDragging ? 52 : 44,
                  transform: "translate(-50%, -50%)",
                  boxShadow: isDragging
                    ? "0 0 0 6px rgba(79,226,255,0.16), 0 0 32px 4px rgba(79,226,255,0.55), 0 8px 20px rgba(0,0,0,0.45)"
                    : "0 0 0 0 rgba(79,226,255,0), 0 0 20px rgba(0,0,0,0.4)",
                  borderColor: isDragging ? "rgba(79,226,255,0.6)" : "rgba(255,255,255,0.3)",
                }}
              >
                {!isDragging && !isDemoing && (
                  <span className="absolute inset-0 -z-10 animate-pulse-glow rounded-full bg-phosphor/20 blur-md" />
                )}
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
