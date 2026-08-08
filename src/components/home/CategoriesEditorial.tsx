import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { categories } from "@/data/categories";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Type scale is driven by catalogue depth, not row order — the deeper the
 * collection, the more editorial weight its headline carries on the page. */
function getSizeClass(count: number) {
  if (count >= 200) return "text-4xl sm:text-6xl lg:text-7xl";
  if (count >= 80) return "text-3xl sm:text-5xl lg:text-6xl";
  return "text-3xl sm:text-4xl lg:text-5xl";
}

function AnimatedName({ text, isActive }: { text: string; isActive: boolean }) {
  return (
    <span className="inline">
      {Array.from(text).map((ch, idx) => (
        <motion.span
          key={idx}
          animate={{ y: isActive ? -7 : 0 }}
          transition={{
            duration: 0.45,
            ease: EASE,
            delay: isActive ? idx * 0.014 : (text.length - idx) * 0.008,
          }}
          style={{ display: "inline-block" }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function MagneticArrow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.span
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: (e.clientX - rect.left - rect.width / 2) * 0.4,
          y: (e.clientY - rect.top - rect.height / 2) * 0.4,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.4 }}
      className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full border border-ink-border-strong text-paper-dim transition-colors duration-500 group-hover:border-phosphor/60 group-hover:text-phosphor"
    >
      <ArrowUpRight className="h-5 w-5" />
    </motion.span>
  );
}

export function CategoriesEditorial() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.5 });

  return (
    <section className="relative overflow-hidden border-y border-ink-border bg-ink-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={categories[active].slug}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="absolute inset-0"
          >
            <PatternPreview pattern={categories[active].pattern} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      </div>

      <div className="container-page relative z-10">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Browse the Library" title="EVERY TOOL, ORGANIZED BY CRAFT." />
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="eyebrow text-paper-dim">Now Viewing</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={categories[active].slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="font-display text-sm uppercase tracking-wide text-phosphor"
              >
                {categories[active].name}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <ul
          className="relative divide-y divide-ink-border border-t border-ink-border"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            cursorX.set(e.clientX - rect.left);
            cursorY.set(e.clientY - rect.top);
          }}
          onMouseLeave={() => setHovered(null)}
        >
          <AnimatePresence>
            {hovered !== null && (
              <motion.div
                key="cursor-preview"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3, ease: EASE }}
                style={{ left: smoothX, top: smoothY }}
                className="pointer-events-none absolute z-20 hidden w-44 -translate-x-1/2 -translate-y-[130%] overflow-hidden rounded-lg border border-ink-border-strong bg-ink-900/90 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.75)] backdrop-blur-sm lg:block"
              >
                <PatternPreview pattern={categories[hovered].pattern} className="h-28 w-full" />
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <span className="font-body text-[11px] uppercase tracking-wide text-paper">
                    {categories[hovered].name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-phosphor" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {categories.map((cat, i) => (
            <li
              key={cat.slug}
              onMouseEnter={() => {
                setActive(i);
                setHovered(i);
              }}
              onFocus={() => setActive(i)}
            >
              <Link
                to={`/products/${cat.slug}`}
                className="group flex flex-col gap-4 py-7 sm:py-8 lg:flex-row lg:items-baseline lg:gap-8"
              >
                <div className="flex items-baseline gap-3 lg:w-32 lg:flex-shrink-0">
                  <span className="font-display text-2xl tabular-nums text-paper-dim transition-colors duration-500 group-hover:text-phosphor sm:text-3xl">
                    {String(cat.count).padStart(3, "0")}
                  </span>
                  <span className="eyebrow !text-[10px] text-paper-dim/60">Catalogued</span>
                </div>

                <div className="flex flex-1 items-baseline gap-6">
                  <h3
                    className={`font-display font-medium uppercase leading-[0.9] text-paper transition-colors duration-500 group-hover:text-phosphor ${getSizeClass(cat.count)}`}
                  >
                    <AnimatedName text={cat.name} isActive={hovered === i} />
                  </h3>
                  <span
                    aria-hidden="true"
                    className="hidden flex-1 -translate-y-1 border-b border-dotted border-ink-border-strong/70 sm:block"
                  />
                </div>

                <div className="flex items-center gap-6 pl-9 lg:w-auto lg:pl-0">
                  <p className="max-w-[15rem] text-sm text-paper-muted transition-all duration-500 lg:max-w-[13rem] lg:text-right lg:opacity-0 lg:translate-x-3 lg:group-hover:opacity-100 lg:group-hover:translate-x-0">
                    {cat.description}
                  </p>
                  <MagneticArrow />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
