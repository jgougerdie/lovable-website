import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

// Slight per-item rhythm so the three quotes don't read as one repeated
// template: alternating scale/weight and a touch of asymmetric indent.
const QUOTE_STYLES = [
  "text-2xl sm:text-3xl lg:text-[2.5rem] font-medium",
  "text-xl sm:text-2xl lg:text-3xl font-normal text-paper-muted",
  "text-2xl sm:text-3xl lg:text-[2.5rem] font-medium",
];

const QUOTE_OFFSETS = ["", "sm:pl-8 lg:pl-16", ""];

export function Testimonials() {
  return (
    <section className="border-t border-ink-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="From the Field" title="TRUSTED ON REAL PROJECTS." align="center" className="mx-auto mb-16 sm:mb-20" />

        <div className="border-t border-ink-border">
          {testimonials.map((t, i) => (
            <div key={t.name} className="border-b border-ink-border py-12 sm:py-14">
              <div className="grid grid-cols-[2rem,1fr] gap-x-6 sm:grid-cols-[3rem,1fr] sm:gap-x-10">
                <Reveal delay={i * 0.12} y={12} className="pt-1">
                  <span className="font-display text-xs text-paper-dim sm:text-sm">{String(i + 1).padStart(2, "0")}</span>
                </Reveal>

                <div className={QUOTE_OFFSETS[i % QUOTE_OFFSETS.length]}>
                  <Reveal delay={i * 0.12} y={28}>
                    <p className={cn("font-display leading-[1.2] text-paper", QUOTE_STYLES[i % QUOTE_STYLES.length])}>
                      <span aria-hidden="true" className="mr-1 align-[-0.12em] text-[1.35em] leading-none text-phosphor/70">
                        &ldquo;
                      </span>
                      {t.quote}
                    </p>
                  </Reveal>

                  <Reveal delay={i * 0.12 + 0.16} y={14}>
                    <div className="mt-7 flex items-center gap-3">
                      <span className="h-px w-8 bg-phosphor/50" aria-hidden="true" />
                      <p className="text-sm">
                        <span className="font-medium text-paper">{t.name}</span>
                        <span className="text-paper-dim"> &mdash; {t.role}</span>
                      </p>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
