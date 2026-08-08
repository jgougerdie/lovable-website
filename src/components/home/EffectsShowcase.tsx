import { useState } from "react";
import { Play } from "lucide-react";
import { effectPreviews } from "@/data/effects";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

/**
 * Short technical "signal readout" per effect — reinforces that each preview
 * is a distinct, deliberately-engineered effect rather than a shared template,
 * even where two effects happen to reuse the same underlying PatternPreview pattern.
 */
const SIGNAL_META: Record<string, { tag: string; unit: string }> = {
  "Cinematic Zoom": { tag: "OPTICAL", unit: "2.4×" },
  "RGB Split": { tag: "CHROMA", unit: "R·G·B" },
  "Film Burn": { tag: "THERMAL", unit: "48°" },
  "VHS Distortion": { tag: "MAGNETIC", unit: "SP" },
  "Light Sweep": { tag: "DIRECTIONAL", unit: "180°" },
  "Liquid Transition": { tag: "FLUID", unit: "Δt" },
  "Digital Glitch": { tag: "DIGITAL", unit: "0x1F" },
  "Chromatic Aberration": { tag: "LENS", unit: "±3px" },
};

/** Tiny hand-drawn signature glyph per effect — a visual fingerprint independent of the shared pattern. */
function SignatureGlyph({ name }: { name: string }) {
  switch (name) {
    case "Cinematic Zoom":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M12 1.5v3.5M12 19v3.5M1.5 12h3.5M19 12h3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "RGB Split":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <circle cx="9" cy="10" r="5.5" stroke="#ff4f8b" strokeWidth="1.1" />
          <circle cx="15" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="12" cy="15" r="5.5" stroke="#7CFFB2" strokeWidth="1.1" opacity="0.85" />
        </svg>
      );
    case "Film Burn":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <path
            d="M12 2.2c1.8 2.8-.8 4.2-.8 6.8a2.8 2.8 0 105.6 0c0-1-.4-1.8-.4-1.8 1.8 1.1 2.8 3.3 2.8 5.6a7.2 7.2 0 11-14.4 0c0-3.7 2.8-4.8 3.8-7.6.5-1.4 1-2.3 3.4-3z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "VHS Distortion":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <rect x="2" y="5.5" width="20" height="13" rx="1.4" stroke="currentColor" strokeWidth="1.15" />
          <path d="M2 9.5h20M2 14.5h20" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
          <circle cx="7.2" cy="12" r="1.6" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="16.8" cy="12" r="1.6" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case "Light Sweep":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <path d="M3 17 17 3M10.5 3H17v6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 12.5V17h4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
        </svg>
      );
    case "Liquid Transition":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <path
            d="M12 2.5s5.8 6.8 5.8 11a5.8 5.8 0 11-11.6 0c0-4.2 5.8-11 5.8-11z"
            stroke="currentColor"
            strokeWidth="1.15"
          />
        </svg>
      );
    case "Digital Glitch":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.15" />
          <rect x="15" y="4.5" width="6" height="6" stroke="currentColor" strokeWidth="1.15" opacity="0.55" />
          <rect x="2.5" y="15" width="6" height="6" stroke="currentColor" strokeWidth="1.15" opacity="0.55" />
          <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
    case "Chromatic Aberration":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
          <path d="M12 3.2l8.3 15.6H3.7L12 3.2z" stroke="currentColor" strokeWidth="1.05" strokeLinejoin="round" />
          <path d="M10.8 3.6l8.3 15.6" stroke="#ff4f8b" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
          <path d="M13.2 3.6l-8.3 15.6" stroke="#7CFFB2" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

function EffectCard({ effect, index }: { effect: (typeof effectPreviews)[number]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const meta = SIGNAL_META[effect.name];
  const accentColor = effect.accent === "violet" ? "#8C7CFF" : "#4FE2FF";
  const accentSoft = effect.accent === "violet" ? "rgba(140,124,255," : "rgba(79,226,255,";

  return (
    <Reveal
      delay={Math.min(index * 0.04, 0.24)}
      className="w-[70vw] max-w-[300px] flex-shrink-0 snap-start sm:w-[38vw] lg:w-[300px]"
    >
      <TiltCard className="group rounded-sm shadow-none transition-shadow duration-500 ease-cinematic hover:shadow-elevate">
        <button
          type="button"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          className="relative block aspect-[3/4] w-full overflow-hidden rounded-sm border text-left transition-colors duration-500 ease-cinematic"
          style={{ borderColor: hovered ? `${accentSoft}0.45)` : "rgba(255,255,255,0.08)" }}
        >
          {/* preview, gently punching in on hover — a literal "zoom" toward the footage */}
          <div className="absolute inset-0 transition-transform duration-[1100ms] ease-cinematic group-hover:scale-[1.07]">
            <PatternPreview pattern={effect.pattern} accent={effect.accent} animated={hovered} className="h-full w-full" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/92 via-ink-950/12 to-transparent" />

          {/* signature top rule */}
          <div
            className="absolute inset-x-0 top-0 h-px transition-opacity duration-500 ease-cinematic"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
              opacity: hovered ? 0.9 : 0.22,
            }}
          />

          {/* index + signal readout */}
          <div className="absolute left-4 top-4 flex items-center gap-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-paper-muted">
            <span className="tabular-nums text-paper/60">{String(index + 1).padStart(2, "0")}</span>
            {meta && (
              <>
                <span className="h-2.5 w-px bg-white/15" aria-hidden />
                <span className="transition-colors duration-500 ease-cinematic" style={{ color: hovered ? accentColor : undefined }}>
                  {meta.tag}
                </span>
                <span
                  className="transition-opacity duration-500 ease-cinematic"
                  style={{ opacity: hovered ? 0.7 : 0, transform: hovered ? "translateX(0)" : "translateX(-3px)" }}
                >
                  {meta.unit}
                </span>
              </>
            )}
          </div>

          {/* signature glyph — a static visual fingerprint, brightens on interaction */}
          <div
            className="absolute right-4 top-16 h-5 w-5 transition-all duration-500 ease-cinematic"
            style={{ color: hovered ? accentColor : "rgba(166,166,172,0.45)", opacity: hovered ? 0.95 : 0.4 }}
            aria-hidden
          >
            <SignatureGlyph name={effect.name} />
          </div>

          {/* play badge → now-playing indicator */}
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <span
              className="whitespace-nowrap font-body text-[10px] font-medium uppercase tracking-[0.16em] text-paper transition-all duration-400 ease-cinematic"
              style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(6px)" }}
            >
              Now Playing
            </span>
            <span
              className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border bg-ink-950/60 text-paper backdrop-blur-sm transition-all duration-400 ease-cinematic"
              style={{
                borderColor: hovered ? `${accentSoft}0.5)` : "rgba(255,255,255,0.2)",
                boxShadow: hovered ? `0 0 18px ${accentSoft}0.35)` : "none",
              }}
            >
              {hovered && (
                <span
                  className="absolute inset-0 animate-ping rounded-full"
                  style={{ background: `${accentSoft}0.25)` }}
                  aria-hidden
                />
              )}
              <Play
                className={cn("h-3.5 w-3.5 translate-x-[1px] transition-opacity duration-300", hovered ? "opacity-0" : "opacity-70")}
              />
              <span
                className="absolute h-1.5 w-1.5 rounded-full transition-transform duration-300 ease-cinematic"
                style={{
                  background: accentColor,
                  boxShadow: `0 0 8px ${accentColor}`,
                  transform: hovered ? "scale(1)" : "scale(0)",
                }}
                aria-hidden
              />
            </span>
          </div>

          {/* copy + scrub bar */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-xl font-medium text-paper">{effect.name}</p>
            <p
              className="mt-1 text-sm text-paper-muted transition-all duration-500 ease-cinematic"
              style={{ opacity: hovered ? 1 : 0.72, transform: hovered ? "translateY(0)" : "translateY(3px)" }}
            >
              {effect.description}
            </p>

            <div className="mt-4 h-px w-full overflow-hidden bg-white/10">
              <div
                className="h-full"
                style={{
                  width: hovered ? "100%" : "0%",
                  background: accentColor,
                  transition: hovered ? "width 4.5s linear" : "width 0ms linear",
                }}
              />
            </div>
          </div>
        </button>
      </TiltCard>
    </Reveal>
  );
}

export function EffectsShowcase() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="effects-heading">
      <div className="container-page mb-12">
        <SectionHeading
          eyebrow="See It in Motion"
          title={<span id="effects-heading">EIGHT EFFECTS. ONE LANGUAGE.</span>}
          description="Hover or focus a card to run its preview. Every effect in the library is built to the same cinematic standard."
        />
      </div>

      <div className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 sm:px-10 lg:px-16">
        {effectPreviews.map((effect, i) => (
          <EffectCard key={effect.name} effect={effect} index={i} />
        ))}
        <div className="flex w-6 flex-shrink-0 sm:w-10 lg:w-16" aria-hidden />
      </div>
    </section>
  );
}
