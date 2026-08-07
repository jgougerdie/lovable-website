import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section className="border-t border-ink-border py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="From the Field" title="TRUSTED ON REAL PROJECTS." align="center" className="mx-auto mb-16" />

        <div className="grid gap-10 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="flex flex-col items-center text-center">
              <Quote className="h-6 w-6 text-phosphor" />
              <p className="mt-6 font-display text-lg leading-snug text-paper sm:text-xl">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-6 text-sm font-medium text-paper">{t.name}</p>
              <p className="text-sm text-paper-dim">{t.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
