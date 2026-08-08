import { useState } from "react";
import { Play } from "lucide-react";
import { effectPreviews } from "@/data/effects";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

function EffectCard({ effect, index }: { effect: (typeof effectPreviews)[number]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal
      delay={Math.min(index * 0.04, 0.24)}
      className="w-[70vw] max-w-[300px] flex-shrink-0 snap-start sm:w-[38vw] lg:w-[280px]"
    >
      <TiltCard className="group rounded-sm shadow-none transition-shadow duration-500 hover:shadow-elevate">
      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-sm border border-ink-border text-left"
      >
        <PatternPreview pattern={effect.pattern} accent={effect.accent} animated={hovered} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />

        <span
          className={cn(
            "absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink-950/60 text-paper backdrop-blur-sm transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-60",
          )}
        >
          <Play className="h-3.5 w-3.5 translate-x-[1px]" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-xl font-medium text-paper">{effect.name}</p>
          <p className="mt-1 text-sm text-paper-muted">{effect.description}</p>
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
          description="Hover to preview. Every effect in the library is built to the same cinematic standard."
        />
      </div>

      <div className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:px-10 lg:px-16">
        {effectPreviews.map((effect, i) => (
          <EffectCard key={effect.name} effect={effect} index={i} />
        ))}
        <div className="flex w-6 flex-shrink-0 sm:w-10 lg:w-16" aria-hidden />
      </div>
    </section>
  );
}
