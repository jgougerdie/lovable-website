import { cn } from "@/lib/utils";
import type { AccentColor, Product } from "@/data/types";

interface PatternPreviewProps {
  pattern: Product["pattern"];
  accent?: AccentColor;
  className?: string;
  animated?: boolean;
}

const accentMap: Record<AccentColor, { solid: string; glow: string; ring: string }> = {
  phosphor: { solid: "#4FE2FF", glow: "rgba(79,226,255,0.45)", ring: "rgba(79,226,255,0.25)" },
  violet: { solid: "#8C7CFF", glow: "rgba(140,124,255,0.4)", ring: "rgba(140,124,255,0.25)" },
};

export function PatternPreview({ pattern, accent = "phosphor", className, animated = true }: PatternPreviewProps) {
  const c = accentMap[accent];

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[radial-gradient(120%_120%_at_50%_0%,#151519_0%,#0a0a0c_60%)]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />

      {pattern === "sweep" && (
        <>
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background: `linear-gradient(135deg, transparent 40%, ${c.glow} 50%, transparent 60%)`,
            }}
          />
          {animated && (
            <div
              className="absolute -inset-y-10 -left-1/3 w-1/3 animate-sweep-pass"
              style={{
                background: `linear-gradient(90deg, transparent, ${c.solid}55, transparent)`,
                filter: "blur(6px)",
              }}
            />
          )}
        </>
      )}

      {pattern === "glitch" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={cn("absolute h-px w-2/3", animated && "animate-glitch-shift")} style={{ background: c.solid, boxShadow: `0 0 12px ${c.glow}`, top: "35%" }} />
          <div className={cn("absolute h-px w-1/2", animated && "animate-glitch-shift")} style={{ background: "#ff4f8b", opacity: 0.5, top: "48%", animationDelay: "0.3s" }} />
          <div className={cn("absolute h-px w-3/4", animated && "animate-glitch-shift")} style={{ background: c.solid, opacity: 0.6, top: "62%", animationDelay: "0.6s" }} />
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)" }} />
        </div>
      )}

      {pattern === "grain" && (
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(80% 60% at 50% 40%, ${c.glow} 0%, transparent 70%)` }}
        />
      )}

      {pattern === "waveform" && (
        <div className="absolute inset-0 flex items-center justify-center gap-[3px] px-8">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className={cn("w-[3px] rounded-full origin-center", animated && "animate-wave-bar")}
              style={{
                height: `${18 + ((i * 37) % 60)}%`,
                background: c.solid,
                opacity: 0.5 + ((i * 13) % 40) / 100,
                animationDelay: `${(i % 8) * 0.12}s`,
              }}
            />
          ))}
        </div>
      )}

      {pattern === "grid" && (
        <div
          className={cn("absolute inset-0 opacity-40", animated && "animate-grid-pan")}
          style={{
            backgroundImage: `linear-gradient(${c.glow} 1px, transparent 1px), linear-gradient(90deg, ${c.glow} 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      )}

      {pattern === "particles" && (
        <div className="absolute inset-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className={cn("absolute rounded-full", animated && "animate-drift")}
              style={{
                left: `${(i * 53) % 100}%`,
                top: `${(i * 31) % 100}%`,
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                background: c.solid,
                opacity: 0.3 + ((i * 7) % 50) / 100,
                boxShadow: `0 0 6px ${c.glow}`,
                animationDelay: `${(i % 6) * 0.4}s`,
                animationDuration: `${4 + (i % 5)}s`,
              }}
            />
          ))}
        </div>
      )}

      {pattern === "burn" && (
        <div
          className={cn("absolute -inset-8 opacity-80", animated && "animate-pulse-glow")}
          style={{
            background: `radial-gradient(45% 45% at 30% 70%, ${c.glow} 0%, transparent 70%), radial-gradient(35% 35% at 75% 30%, ${accentMap.violet.glow} 0%, transparent 70%)`,
            filter: "blur(4px)",
          }}
        />
      )}

      <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
    </div>
  );
}
