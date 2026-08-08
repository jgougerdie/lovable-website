import { ArrowRight, Check } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CountUp } from "@/components/ui/CountUp";
import { bundle } from "@/data/bundle";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/context/StoreContext";
import type { AccentColor, Product } from "@/data/types";

const bundleProduct: Product = {
  id: "bundle-complete",
  slug: "complete-motion-library",
  name: bundle.name,
  category: "bundles",
  type: "Complete Library",
  tagline: bundle.tagline,
  description: bundle.description,
  price: bundle.price,
  compareAtPrice: bundle.compareAtPrice,
  compatibility: ["Premiere Pro", "Final Cut Pro", "DaVinci Resolve", "After Effects"],
  formats: ["MOGRT", "FCPX", "DRT", "AEP", "MP4 Alpha", "WAV"],
  version: "Current + all future releases",
  requirements: "Any modern NLE",
  itemCount: "1,600+ assets",
  whatsIncluded: bundle.stats.map((s) => `${s.value} ${s.label}`),
  tags: ["bestseller"],
  accent: "phosphor",
  pattern: "burn",
};

// Each line item gets its own visual signature — an "unboxing" of the library
// rather than a flat list of numbers.
const swatchByLabel: Record<string, { pattern: Product["pattern"]; accent: AccentColor }> = {
  Transitions: { pattern: "sweep", accent: "phosphor" },
  "Motion Elements": { pattern: "particles", accent: "violet" },
  Overlays: { pattern: "grain", accent: "phosphor" },
  "Cinematic Effects": { pattern: "glitch", accent: "violet" },
  "Title Animations": { pattern: "grid", accent: "phosphor" },
  "Sound Effects": { pattern: "waveform", accent: "violet" },
};

export default function Bundles() {
  const { addToCart } = useStore();
  const savingsPct = Math.round((1 - bundle.price / bundle.compareAtPrice) * 100);

  return (
    <div className="pt-32 pb-24">
      <PageMeta title="Bundles" description="Complete creative libraries bundled at a fraction of the individual price." />

      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-phosphor/60" aria-hidden="true" />
            The Complete Library
          </p>
          <h1 className="font-display max-w-3xl text-display-xl font-medium uppercase leading-[0.94] text-paper sm:text-display-2xl">
            Own the Entire
            <br />
            Creative Library.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper-muted sm:text-xl">{bundle.tagline}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:items-start lg:gap-16">
          {/* Layered visual collage */}
          <Reveal>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-sm border border-ink-border-strong shadow-elevate-lg sm:col-span-4 sm:aspect-[16/9]">
                <PatternPreview pattern="burn" accent="violet" className="h-full w-full" />
                <div className="absolute inset-0 opacity-50 mix-blend-screen">
                  <PatternPreview pattern="grid" accent="phosphor" className="h-full w-full" animated={false} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="eyebrow mb-2">Everything, Bundled</p>
                    <p className="font-display text-2xl font-medium text-paper">{bundleProduct.itemCount}</p>
                  </div>
                  <p className="hidden max-w-[14rem] text-right text-xs leading-relaxed text-paper-dim sm:block">
                    One license, every category, growing with each new release.
                  </p>
                </div>
              </div>

              {bundle.stats.slice(0, 4).map((s) => {
                const swatch = swatchByLabel[s.label] ?? { pattern: "grid" as const, accent: "phosphor" as const };
                return (
                  <div
                    key={s.label}
                    className="relative aspect-square overflow-hidden rounded-sm border border-ink-border"
                  >
                    <PatternPreview pattern={swatch.pattern} accent={swatch.accent} className="h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
                    <p className="absolute bottom-2 left-2.5 right-2.5 text-[0.65rem] uppercase leading-tight tracking-[0.08em] text-paper-muted">
                      {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Conversion panel — the moment of purchase */}
          <Reveal delay={0.1}>
            <div className="rounded-sm border border-ink-border-strong bg-ink-900/60 p-8 shadow-elevate-lg">
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow text-violet">Bundle Pricing</span>
                <span className="rounded-full border border-phosphor/40 bg-phosphor/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.1em] text-phosphor">
                  Save {savingsPct}%
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-medium text-paper">{bundle.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-paper-muted">{bundle.description}</p>

              <div className="mt-7 flex items-baseline gap-3">
                <span className="font-display text-4xl font-medium tabular-nums text-paper sm:text-5xl">
                  {formatPrice(bundle.price)}
                </span>
                <span className="tabular-nums text-paper-dim line-through">{formatPrice(bundle.compareAtPrice)}</span>
              </div>
              <p className="mt-2 text-sm text-paper-dim">One-time payment. Lifetime access &amp; every future release.</p>

              <MagneticButton className="mt-8 block">
                <button type="button" onClick={() => addToCart(bundleProduct)} className="btn-primary group w-full">
                  Get the Complete Library
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </MagneticButton>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-ink-border pt-6">
                {bundleProduct.compatibility.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-ink-border-strong px-3 py-1 text-[0.65rem] uppercase tracking-[0.08em] text-paper-dim"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full unboxing — every category, given its own weight */}
        <div className="mt-24">
          <Reveal>
            <p className="eyebrow mb-4">What's Inside</p>
            <h3 className="font-display text-display-md font-medium text-paper">
              Six categories. One license.
            </h3>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 grid gap-px overflow-hidden rounded-sm border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
            {bundle.stats.map((s, i) => {
              const swatch = swatchByLabel[s.label] ?? { pattern: "grid" as const, accent: "phosphor" as const };
              return (
                <div key={s.label} className="group relative flex items-center gap-5 bg-ink-950/80 p-6 transition-colors duration-300 ease-cinematic hover:bg-ink-900">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-ink-border">
                    <PatternPreview pattern={swatch.pattern} accent={swatch.accent} className="h-full w-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <CountUp value={s.value} className="font-display text-2xl font-medium text-phosphor" />
                      <span className="font-display text-xs text-paper-dim/50">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm text-paper-muted">
                      <Check className="h-3.5 w-3.5 shrink-0 text-phosphor" />
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
