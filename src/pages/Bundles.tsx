import { ArrowRight, Check } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { bundle } from "@/data/bundle";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/data/types";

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

export default function Bundles() {
  const { addToCart } = useStore();

  return (
    <div className="pt-32 pb-24">
      <PageMeta title="Bundles" description="Complete creative libraries bundled at a fraction of the individual price." />

      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-5">Bundles</p>
          <h1 className="font-display text-display-lg font-medium uppercase text-paper sm:text-display-xl">
            Own the Entire
            <br />
            Creative Library.
          </h1>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-sm border border-ink-border">
              <PatternPreview pattern="burn" accent="violet" className="h-full w-full" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-display-md font-medium text-paper">{bundle.name}</h2>
              <p className="mt-4 text-lg text-paper-muted">{bundle.description}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-display text-4xl font-medium tabular-nums text-paper">{formatPrice(bundle.price)}</span>
                <span className="tabular-nums text-paper-dim line-through">{formatPrice(bundle.compareAtPrice)}</span>
              </div>
              <p className="mt-2 text-sm text-paper-dim">One-time payment. Lifetime access &amp; every future release.</p>
            </Reveal>

            <Reveal delay={0.14}>
              <MagneticButton className="mt-8 block">
                <button type="button" onClick={() => addToCart(bundleProduct)} className="btn-primary group">
                  Get the Complete Library
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </MagneticButton>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-10 flex flex-col gap-3 border-t border-ink-border pt-8">
                {bundle.stats.map((s) => (
                  <li key={s.label} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-3 text-paper-muted">
                      <Check className="h-4 w-4 text-phosphor" />
                      {s.label}
                    </span>
                    <span className="font-display text-paper">{s.value}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
