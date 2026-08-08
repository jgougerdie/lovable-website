import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function FeaturedProducts() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const featured = products.filter((p) => p.featured);
  const count = featured.length;

  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const [visibleRatio, setVisibleRatio] = useState(0.3);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollXProgress } = useScroll({ container: scrollerRef });
  const smoothProgress = useSpring(scrollXProgress, { stiffness: 260, damping: 42, mass: 0.5 });
  const thumbLeft = useTransform(smoothProgress, (v) => `${v * (100 - visibleRatio * 100)}%`);

  const measure = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setVisibleRatio(Math.min(1, el.clientWidth / el.scrollWidth));
    setEdges({
      atStart: el.scrollLeft <= 4,
      atEnd: maxScroll <= 4 || el.scrollLeft >= maxScroll - 4,
    });
    const step = (cardRef.current?.offsetWidth ?? 300) + 24;
    setActiveIndex(Math.min(count - 1, Math.round(el.scrollLeft / step)));
  };

  useEffect(() => {
    measure();
    const el = scrollerRef.current;
    if (!el) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        measure();
        ticking = false;
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = (cardRef.current?.offsetWidth ?? 300) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="py-24 sm:py-32" aria-labelledby="featured-heading">
      <div className="container-page mb-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="The Catalog"
          title={<span id="featured-heading">BUILT FOR THE EDIT.</span>}
          description="A curated set of the tools editors reach for on every single project."
        />

        <div className="flex shrink-0 items-center gap-6">
          <div className="hidden font-display text-sm tabular-nums text-paper-dim sm:block" aria-hidden>
            <span className="text-paper">{String(activeIndex + 1).padStart(2, "0")}</span>
            <span className="mx-2 text-ink-border-strong">—</span>
            {String(count).padStart(2, "0")}
          </div>

          <div className="flex gap-3">
            <MagneticButton strength={0.4}>
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={edges.atStart}
                aria-label="Scroll products left"
                className="flex h-12 w-12 items-center justify-center rounded-sm border border-ink-border text-paper transition-colors duration-300 ease-cinematic hover:border-phosphor/50 hover:text-phosphor disabled:pointer-events-none disabled:opacity-25"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            </MagneticButton>
            <MagneticButton strength={0.4}>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={edges.atEnd}
                aria-label="Scroll products right"
                className="flex h-12 w-12 items-center justify-center rounded-sm border border-ink-border text-paper transition-colors duration-300 ease-cinematic hover:border-phosphor/50 hover:text-phosphor disabled:pointer-events-none disabled:opacity-25"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* scroll-progress rail */}
      <div className="container-page mb-8">
        <div className="relative h-px w-full bg-ink-border">
          <motion.div
            style={{ left: thumbLeft, width: `${visibleRatio * 100}%` }}
            className="absolute top-0 h-px bg-phosphor shadow-[0_0_10px_rgba(79,226,255,0.6)]"
          />
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-6 sm:px-10 lg:gap-8 lg:px-16"
      >
        {featured.map((product, i) => (
          <motion.div
            key={product.id}
            ref={i === 0 ? cardRef : undefined}
            initial={{ opacity: 0, y: 56, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4, margin: "0px -5% -5% -5%" }}
            transition={{ duration: 0.9, delay: Math.min(i * 0.07, 0.28), ease: EASE }}
            className="w-[78vw] max-w-[340px] flex-shrink-0 snap-start sm:w-[42vw] lg:w-[300px]"
          >
            <div className="mb-3 flex items-baseline justify-between">
              <span className="eyebrow !text-paper-dim">{String(i + 1).padStart(2, "0")}</span>
              <span
                className={cn(
                  "eyebrow transition-opacity duration-500",
                  product.accent === "violet" ? "!text-violet" : "!text-phosphor",
                )}
              >
                {product.category.replace("-", " ")}
              </span>
            </div>
            <ProductCard product={product} />
          </motion.div>
        ))}
        <div className="flex w-6 flex-shrink-0 items-center justify-center sm:w-10 lg:w-16" aria-hidden />
      </div>

      <div className="container-page mt-10 flex items-center justify-between">
        <Link
          to="/products"
          className="link-underline group inline-flex items-center gap-2 text-sm font-medium text-paper-muted hover:text-paper"
        >
          View all products
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-cinematic group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <p className="hidden font-body text-xs uppercase tracking-[0.14em] text-paper-dim sm:block">
          {count} featured tools
        </p>
      </div>
    </section>
  );
}
