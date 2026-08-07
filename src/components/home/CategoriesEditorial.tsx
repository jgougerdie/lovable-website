import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { categories } from "@/data/categories";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CategoriesEditorial() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden border-y border-ink-border bg-ink-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={categories[active].slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <PatternPreview pattern={categories[active].pattern} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      </div>

      <div className="container-page relative z-10">
        <SectionHeading eyebrow="Browse the Library" title="EVERY TOOL, ORGANIZED BY CRAFT." className="mb-14" />

        <ul className="divide-y divide-ink-border border-t border-ink-border">
          {categories.map((cat, i) => (
            <li key={cat.slug} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <Link
                to={`/products/${cat.slug}`}
                className="group flex flex-col items-start justify-between gap-3 py-6 transition-colors duration-300 sm:flex-row sm:items-center sm:py-8"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-body text-sm text-paper-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-3xl font-medium uppercase text-paper transition-colors duration-300 group-hover:text-phosphor sm:text-5xl lg:text-6xl">
                    {cat.name}
                  </span>
                </div>
                <div className="flex items-center gap-6 pl-9 sm:pl-0">
                  <span className="max-w-xs text-sm text-paper-muted sm:text-right">{cat.description}</span>
                  <span className="hidden text-sm text-paper-dim sm:block">{cat.count}+</span>
                  <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-paper-dim transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-phosphor" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
