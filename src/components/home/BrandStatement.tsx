import { motion, type Variants } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const lineOne = ["BUILT", "FOR", "PEOPLE"];
const lineTwo = ["WHO", "THINK", "IN"];

const headlineContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const wordVariant: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1.1, ease: EASE },
  },
};

function KineticWord({ word, className }: { word: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.1em] pr-[0.22em] sm:pr-[0.28em]">
      <motion.span variants={wordVariant} className={className ? `inline-block ${className}` : "inline-block"}>
        {word}
      </motion.span>
    </span>
  );
}

export function BrandStatement() {
  return (
    <section className="relative overflow-hidden border-y border-ink-border py-32 sm:py-44 lg:py-52">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-phosphor/[0.05] blur-[110px] sm:h-[42rem] sm:w-[42rem]"
      />
      {/* faint grain for atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grain opacity-[0.02] mix-blend-overlay" />

      <div className="container-page relative">
        {/* viewfinder-style corner marks — a quiet nod to the frame/crop guides of an editing timeline */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-6 -left-2 h-4 w-4 border-l border-t border-phosphor/25 sm:-top-8 sm:h-6 sm:w-6"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-6 -right-2 h-4 w-4 border-b border-r border-phosphor/25 sm:-bottom-8 sm:h-6 sm:w-6"
        />

        <div className="flex items-center justify-between gap-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-phosphor/50" />
              Our Philosophy
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="hidden font-body text-xs uppercase tracking-[0.2em] text-paper-dim sm:block">Manifesto</p>
          </Reveal>
        </div>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          variants={headlineContainer}
          className="mt-14 font-display text-display-xl font-medium uppercase leading-[0.96] text-paper sm:mt-20"
        >
          <div className="flex flex-wrap">
            {lineOne.map((word) => (
              <KineticWord key={word} word={word} />
            ))}
          </div>
          <div className="flex flex-wrap pl-[6%] sm:pl-[12%] lg:pl-[16%]">
            {lineTwo.map((word) => (
              <KineticWord key={word} word={word} />
            ))}
            <KineticWord word="MOTION." className="text-phosphor" />
          </div>
        </motion.h2>

        <Reveal delay={0.55} className="mt-14 flex justify-start sm:mt-16 sm:justify-end">
          <p className="max-w-sm text-left font-body text-base leading-relaxed text-paper-muted sm:text-lg sm:text-right">
            <span className="mb-4 block h-px w-8 bg-ink-border-strong sm:ml-auto" />
            We create tools for editors, filmmakers and motion designers who care about every cut, every transition
            and every frame.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
