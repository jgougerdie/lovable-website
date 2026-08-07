import { Reveal } from "@/components/ui/Reveal";

export function BrandStatement() {
  return (
    <section className="border-y border-ink-border py-24 sm:py-32">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.4fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Our Philosophy</p>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="font-display text-display-md font-medium uppercase leading-[1.04] text-paper sm:text-display-lg">
                BUILT FOR PEOPLE
                <br />
                WHO THINK IN MOTION.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg">
                We create tools for editors, filmmakers and motion designers who care about every cut, every
                transition and every frame.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
