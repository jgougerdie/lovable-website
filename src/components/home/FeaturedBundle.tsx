import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { bundle } from "@/data/bundle";
import { formatPrice } from "@/lib/utils";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

export function FeaturedBundle() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-sm border border-ink-border shadow-elevate-lg">
          <div className="absolute inset-0">
            <PatternPreview pattern="burn" accent="violet" className="h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />

          <div className="relative z-10 grid gap-12 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-[1.2fr,1fr] lg:gap-16 lg:px-16 lg:py-24">
            <div>
              <Reveal>
                <p className="eyebrow mb-6">The Complete Library</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-display-lg font-medium uppercase leading-[0.98] text-paper sm:text-display-xl">
                  {bundle.name}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-paper-muted sm:text-lg">
                  {bundle.description}
                </p>
              </Reveal>

              <Reveal delay={0.15} className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
                {bundle.stats.map((s) => (
                  <div key={s.label}>
                    <CountUp value={s.value} className="font-display text-3xl font-medium text-phosphor" />
                    <p className="mt-1 text-xs uppercase tracking-[0.1em] text-paper-dim">{s.label}</p>
                  </div>
                ))}
              </Reveal>
            </div>

            <div className="flex flex-col justify-end gap-6 lg:items-end lg:text-right">
              <Reveal delay={0.1}>
                <div className="flex items-baseline gap-3 lg:justify-end">
                  <span className="font-display text-4xl font-medium tabular-nums text-paper sm:text-5xl">
                    {formatPrice(bundle.price)}
                  </span>
                  <span className="tabular-nums text-paper-dim line-through">{formatPrice(bundle.compareAtPrice)}</span>
                </div>
                <p className="mt-2 text-sm text-paper-dim">One-time payment. Lifetime access &amp; updates.</p>
              </Reveal>
              <Reveal delay={0.15}>
                <MagneticButton>
                  <Link to="/bundles" className="btn-primary group">
                    Get the Complete Library
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </MagneticButton>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
