import { cn } from "@/lib/utils";
import type { AccentColor, Product } from "@/data/types";

interface PatternPreviewProps {
  pattern: Product["pattern"];
  accent?: AccentColor;
  className?: string;
  animated?: boolean;
}

const accentMap: Record<
  AccentColor,
  { solid: string; glow: string; soft: string; ring: string; hot: string }
> = {
  phosphor: {
    solid: "#4FE2FF",
    glow: "rgba(79,226,255,0.45)",
    soft: "rgba(79,226,255,0.16)",
    ring: "rgba(79,226,255,0.25)",
    hot: "rgba(217,251,255,0.95)",
  },
  violet: {
    solid: "#8C7CFF",
    glow: "rgba(140,124,255,0.4)",
    soft: "rgba(140,124,255,0.14)",
    ring: "rgba(140,124,255,0.25)",
    hot: "rgba(228,224,255,0.95)",
  },
};

/**
 * Generative, art-directed stand-ins for real footage. Every pattern is built from
 * layered gradients + blend modes rather than a single flat wash, so each preview
 * reads as "light behaving in a scene" instead of a CSS demo.
 */
export function PatternPreview({ pattern, accent = "phosphor", className, animated = true }: PatternPreviewProps) {
  const c = accentMap[accent];
  const other = accent === "phosphor" ? accentMap.violet : accentMap.phosphor;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-[radial-gradient(130%_110%_at_50%_-8%,#18181d_0%,#0b0b0d_55%,#050506_100%)]",
        className,
      )}
      aria-hidden="true"
    >
      {/* depth vignette — keeps every pattern grounded in the same "lit black box" */}
      <div className="absolute inset-0 [box-shadow:inset_0_0_46px_14px_rgba(0,0,0,0.55)]" />

      <div className="absolute inset-0">
        {pattern === "streaks" && (
          <>
            {[
              { top: "4%", w: "150%", h: "9%", blur: 16, op: 0.12 },
              { top: "24%", w: "165%", h: "5%", blur: 7, op: 0.22 },
              { top: "48%", w: "155%", h: "13%", blur: 22, op: 0.09 },
              { top: "68%", w: "175%", h: "4%", blur: 5, op: 0.3 },
              { top: "86%", w: "140%", h: "7%", blur: 12, op: 0.14 },
            ].map((s, i) => (
              <div
                key={i}
                className="absolute left-[-25%]"
                style={{
                  top: s.top,
                  width: s.w,
                  height: s.h,
                  background: `linear-gradient(90deg, transparent 0%, ${i % 2 ? other.solid : c.solid} 45%, ${i % 2 ? other.solid : c.solid} 55%, transparent 100%)`,
                  opacity: s.op,
                  filter: `blur(${s.blur}px)`,
                  transform: "rotate(-16deg)",
                  mixBlendMode: "screen",
                }}
              />
            ))}
            {animated && (
              <div className="absolute -inset-y-12 left-[-15%] w-full" style={{ transform: "rotate(-16deg)" }}>
                <div
                  className="h-2.5 w-1/5 animate-sweep-pass"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${c.solid}, ${other.solid}88, transparent)`,
                    filter: "blur(2.5px)",
                    mixBlendMode: "screen",
                    animationDuration: "3.8s",
                  }}
                />
              </div>
            )}
          </>
        )}

        {pattern === "glitch" && (
          <>
            {[
              { top: "30%", w: "68%" },
              { top: "44%", w: "42%" },
              { top: "58%", w: "78%" },
              { top: "70%", w: "28%" },
            ].map((l, i) => (
              <div key={i} className="absolute left-1/2 -translate-x-1/2" style={{ top: l.top, width: l.w }}>
                <div
                  className={cn("h-px w-full", animated && "animate-glitch-shift")}
                  style={{
                    background: "#ff3d7a",
                    opacity: 0.5,
                    mixBlendMode: "screen",
                    transform: "translateX(-2px)",
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
                <div
                  className={cn("-mt-px h-px w-full", animated && "animate-glitch-shift")}
                  style={{
                    background: c.solid,
                    boxShadow: `0 0 10px ${c.glow}`,
                    mixBlendMode: "screen",
                    animationDelay: `${i * 0.15 + 0.05}s`,
                  }}
                />
              </div>
            ))}
            {animated &&
              [0, 1].map((i) => (
                <div
                  key={`block-${i}`}
                  className="absolute animate-glitch-shift"
                  style={{
                    top: `${18 + i * 42}%`,
                    left: 0,
                    width: `${28 + i * 18}%`,
                    height: "3px",
                    background: c.solid,
                    opacity: 0.45,
                    animationDelay: `${i * 0.9}s`,
                    animationDuration: "0.5s",
                  }}
                />
              ))}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
              }}
            />
            {animated && (
              <div
                className="absolute inset-x-0 h-1/3 animate-scan opacity-[0.08]"
                style={{
                  background: `linear-gradient(180deg, transparent, ${c.solid}, transparent)`,
                  mixBlendMode: "screen",
                }}
              />
            )}
          </>
        )}

        {pattern === "grain" && (
          <>
            <div
              className="absolute inset-0"
              style={{ background: `radial-gradient(72% 55% at 36% 30%, ${c.soft} 0%, transparent 68%)` }}
            />
            <div
              className="absolute inset-0"
              style={{ background: `radial-gradient(52% 42% at 82% 88%, ${other.soft} 0%, transparent 72%)` }}
            />
            <div
              className="absolute inset-0 bg-grain mix-blend-overlay opacity-[0.5]"
              style={{ backgroundSize: "170px 170px" }}
            />
            <div
              className="absolute inset-0 bg-grain mix-blend-soft-light opacity-[0.3]"
              style={{ backgroundSize: "80px 80px", transform: "rotate(9deg) scale(1.4)" }}
            />
            {animated && (
              <div
                className="absolute inset-0 bg-grain mix-blend-overlay opacity-[0.12] animate-pulse-glow"
                style={{ backgroundSize: "250px 250px" }}
              />
            )}
          </>
        )}

        {pattern === "waveform" && (
          <div className="absolute inset-0 flex items-center justify-center px-8">
            <div
              className="pointer-events-none absolute inset-x-6 top-1/2 h-px -translate-y-1/2"
              style={{ background: `linear-gradient(90deg, transparent, ${c.glow}, transparent)` }}
            />
            <div className="flex items-center gap-[3px]">
              {Array.from({ length: 26 }).map((_, i) => {
                const amp = 14 + ((Math.sin(i * 0.7) + 1) / 2) * 34;
                const delay = `${(i % 9) * 0.09}s`;
                const dur = `${1 + (i % 4) * 0.15}s`;
                return (
                  <div key={i} className="flex flex-col items-center">
                    <div
                      className={cn("w-[2.5px] origin-bottom rounded-full", animated && "animate-wave-bar")}
                      style={{
                        height: `${amp}px`,
                        background: `linear-gradient(180deg, ${c.solid}, transparent)`,
                        opacity: 0.9,
                        animationDelay: delay,
                        animationDuration: dur,
                      }}
                    />
                    <div
                      className={cn("mt-[2px] w-[2.5px] origin-top rounded-full", animated && "animate-wave-bar")}
                      style={{
                        height: `${amp * 0.45}px`,
                        background: `linear-gradient(0deg, ${c.solid}, transparent)`,
                        opacity: 0.28,
                        animationDelay: delay,
                        animationDuration: dur,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {pattern === "grid" && (
          <>
            <div
              className={cn("absolute inset-0 opacity-[0.32]", animated && "animate-grid-pan")}
              style={{
                backgroundImage: `linear-gradient(${c.glow} 1px, transparent 1px), linear-gradient(90deg, ${c.glow} 1px, transparent 1px)`,
                backgroundSize: "16px 16px",
                WebkitMaskImage: "radial-gradient(120% 100% at 50% 30%, black 30%, transparent 92%)",
                maskImage: "radial-gradient(120% 100% at 50% 30%, black 30%, transparent 92%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.55]"
              style={{
                backgroundImage: `linear-gradient(${c.solid}38 1px, transparent 1px), linear-gradient(90deg, ${c.solid}38 1px, transparent 1px)`,
                backgroundSize: "64px 64px",
                WebkitMaskImage: "radial-gradient(120% 100% at 50% 30%, black 20%, transparent 85%)",
                maskImage: "radial-gradient(120% 100% at 50% 30%, black 20%, transparent 85%)",
              }}
            />
            {animated && (
              <div
                className="absolute inset-x-0 h-1/4 animate-scan"
                style={{
                  background: `linear-gradient(180deg, transparent, ${c.glow}, transparent)`,
                  mixBlendMode: "screen",
                }}
              />
            )}
          </>
        )}

        {pattern === "particles" && (
          <>
            {Array.from({ length: 10 }).map((_, i) => {
              const seed = i * 47 + 3;
              return (
                <span
                  key={`far-${i}`}
                  className={cn("absolute rounded-full", animated && "animate-float")}
                  style={{
                    left: `${(seed * 1.7) % 100}%`,
                    top: `${(seed * 2.3) % 100}%`,
                    width: "9px",
                    height: "9px",
                    background: c.solid,
                    opacity: 0.08,
                    filter: "blur(5px)",
                    animationDelay: `${(i % 5) * 0.6}s`,
                    animationDuration: `${7 + (i % 4)}s`,
                  }}
                />
              );
            })}
            {Array.from({ length: 14 }).map((_, i) => {
              const seed = i * 31 + 11;
              return (
                <span
                  key={`mid-${i}`}
                  className={cn("absolute rounded-full", animated && "animate-drift")}
                  style={{
                    left: `${(seed * 2.1) % 100}%`,
                    top: `${(seed * 1.3) % 100}%`,
                    width: `${3 + (i % 3)}px`,
                    height: `${3 + (i % 3)}px`,
                    background: i % 4 === 0 ? other.solid : c.solid,
                    opacity: 0.3 + ((i * 7) % 40) / 100,
                    boxShadow: `0 0 8px ${c.glow}`,
                    animationDelay: `${(i % 6) * 0.4}s`,
                    animationDuration: `${4 + (i % 5)}s`,
                  }}
                />
              );
            })}
            {Array.from({ length: 6 }).map((_, i) => {
              const seed = i * 61 + 5;
              return (
                <span
                  key={`near-${i}`}
                  className={cn("absolute rounded-full", animated && "animate-drift")}
                  style={{
                    left: `${(seed * 1.9) % 100}%`,
                    top: `${(seed * 2.7) % 100}%`,
                    width: "2px",
                    height: "2px",
                    background: "#fff",
                    opacity: 0.75,
                    boxShadow: `0 0 4px #fff, 0 0 10px ${c.glow}`,
                    animationDelay: `${(i % 4) * 0.3}s`,
                    animationDuration: `${3 + (i % 3)}s`,
                  }}
                />
              );
            })}
          </>
        )}

        {pattern === "sweep" && (
          <>
            <div
              className="absolute inset-0 opacity-60"
              style={{ background: `linear-gradient(135deg, transparent 42%, ${c.soft} 50%, transparent 58%)` }}
            />
            <div
              className="absolute -right-10 -top-10 h-1/2 w-1/2 rounded-full opacity-40"
              style={{ background: `radial-gradient(circle, ${c.glow}, transparent 70%)`, filter: "blur(10px)" }}
            />
            {animated && (
              <>
                <div
                  className="absolute -inset-y-10 -left-1/3 w-1/3 animate-sweep-pass"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${other.solid}44, transparent)`,
                    filter: "blur(10px)",
                    animationDuration: "3.4s",
                  }}
                />
                <div
                  className="absolute -inset-y-10 -left-1/3 w-1/4 animate-sweep-pass"
                  style={{
                    background: `linear-gradient(90deg, transparent, #fff, ${c.solid}, transparent)`,
                    filter: "blur(3px)",
                    mixBlendMode: "screen",
                    animationDuration: "2.8s",
                  }}
                />
              </>
            )}
          </>
        )}

        {pattern === "burn" && (
          <>
            <div
              className={cn("absolute -inset-10", animated && "animate-pulse-glow")}
              style={{
                background: `radial-gradient(38% 38% at 30% 68%, ${c.glow} 0%, transparent 70%), radial-gradient(30% 30% at 74% 26%, ${other.glow} 0%, transparent 72%)`,
                filter: "blur(6px)",
              }}
            />
            <div
              className={cn("absolute inset-0", animated && "animate-float")}
              style={{
                background: `radial-gradient(16% 16% at 32% 66%, ${c.hot} 0%, transparent 82%)`,
                mixBlendMode: "screen",
                animationDuration: "5s",
              }}
            />
            <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 50px 10px rgba(0,0,0,0.6)" }} />
          </>
        )}
      </div>

      {/* ambient film grain — present on every pattern for material consistency */}
      <div className="absolute inset-0 bg-grain opacity-[0.045] mix-blend-overlay" />

      {/* faint top sheen so the box always reads as "lit", never flat */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.035] via-transparent to-black/25" />

      <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
    </div>
  );
}
