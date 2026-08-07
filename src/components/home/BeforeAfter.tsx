import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AbstractFrame } from "./AbstractFrame";

export function BeforeAfter() {
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPercent((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPercent((p) => Math.min(100, p + 4));
  };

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
            className="relative aspect-video w-full touch-none select-none overflow-hidden rounded-sm border border-ink-border"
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

            <div
              className="absolute inset-y-0 z-10 w-px bg-paper/80"
              style={{ left: `${percent}%` }}
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison slider"
                aria-valuenow={Math.round(percent)}
                aria-valuemin={0}
                aria-valuemax={100}
                onKeyDown={onKeyDown}
                className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/30 bg-ink-950/80 text-paper shadow-[0_0_20px_rgba(0,0,0,0.4)] backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor"
              >
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
