import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { bundle } from "@/data/bundle";
import { formatPrice } from "@/lib/utils";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

export function FeaturedBundle() {
  const savingsPct = Math.round((1 - bundle.price / bundle.compareAtPrice) * 100);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-sm border border-ink-border shadow-elevate-lg">
          {/* Layered background composition */}
          <div className="absolute inset-0">
            <PatternPreview pattern="burn" accent="violet" className="h-full w-full" />
          </div>
          <div className="absolute inset-0 opacity-40 mix-blend-screen">
            <PatternPreview pattern="grid" accent="phosphor" className="h-full w-full" animated={false} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/50 via-transparent to-ink-950/30" />

          {/* Floating accent swatches — decorative "unboxing" fragments */}
          <div className="pointer-events-none absolute right-10 top-10 hidden h-20 w-20 -rotate-6 overflow-hidden rounded-sm border border-ink-border-strong shadow-elevate lg:block animate-float">
            <PatternPreview pattern="waveform" accent="phosphor" className="h-full w-full" />
          </div>
          <div
            className="pointer-events-none absolute right-32 top-40 hidden h-14 w-14 rotate-12 overflow-hidden rounded-sm border border-ink-border-strong shadow-elevate lg:block animate-float"
            style={{ animationDelay: "1.4s" }}
          >
            <PatternPreview pattern="sweep" accent="violet" className="h-full w-full" />
          </div>

          <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            {/* Full-width dramatic headline */}
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-phosphor/60" aria-hidden="true" />
                The Complete Library
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display max-w-4xl text-display-lg font-medium uppercase leading-[0.94] text-paper sm:text-display-xl">
                {bundle.name}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg">
                {bundle.description}
              </p>
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr,0.9fr] lg:gap-16">
              {/* Value unboxing grid */}
              <Reveal delay={0.15}>
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink-border bg-ink-border sm:grid-cols-3">
                  {bundle.stats.map((s, i) => (
                    <div
                      key={s.label}
                      className="group relative bg-ink-950/80 px-5 py-6 transition-colors duration-300 ease-cinematic hover:bg-ink-900"
                    >
                      <span className="absolute right-3 top-3 font-display text-[0.65rem] text-paper-dim/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <CountUp value={s.value} className="font-display text-3xl font-medium text-phosphor sm:text-4xl" />
                      <p className="mt-1 text-xs uppercase tracking-[0.1em] text-paper-dim">{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Conversion panel */}
              <Reveal delay={0.2}>
                <div className="flex h-full flex-col justify-between rounded-sm border border-ink-border-strong bg-ink-950/70 p-7 backdrop-blur-sm sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="eyebrow text-violet">Bundle Pricing</span>
                      <span className="rounded-full border border-phosphor/40 bg-phosphor/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.1em] text-phosphor">
                        Save {savingsPct}%
                      </span>
                    </div>
                    <div className="mt-5 flex items-baseline gap-3">
                      <span className="font-display text-4xl font-medium tabular-nums text-paper sm:text-5xl">
                        {formatPrice(bundle.price)}
                      </span>
                      <span className="tabular-nums text-paper-dim line-through">{formatPrice(bundle.compareAtPrice)}</span>
                    </div>
                    <p className="mt-2 text-sm text-paper-dim">One-time payment. Lifetime access &amp; every future release.</p>
                  </div>

                  <MagneticButton className="mt-8 block">
                    <Link to="/bundles" className="btn-primary group w-full">
                      Get the Complete Library
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </MagneticButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
