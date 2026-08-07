import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProducts() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const featured = products.filter((p) => p.featured);

  const scrollBy = (dir: 1 | -1) => {
    scrollerRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section className="py-24 sm:py-32" aria-labelledby="featured-heading">
      <div className="container-page mb-12 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="The Catalog"
          title={<span id="featured-heading">BUILT FOR THE EDIT.</span>}
          description="A curated set of the tools editors reach for on every single project."
        />
        <Reveal className="flex gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll products left"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-border text-paper transition-colors hover:border-phosphor/50 hover:text-phosphor"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll products right"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-border text-paper transition-colors hover:border-phosphor/50 hover:text-phosphor"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>

      <div
        ref={scrollerRef}
        className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 sm:px-10 lg:px-16"
      >
        {featured.map((product, i) => (
          <Reveal
            key={product.id}
            delay={Math.min(i * 0.05, 0.3)}
            className="w-[78vw] max-w-[340px] flex-shrink-0 snap-start sm:w-[42vw] lg:w-[300px]"
          >
            <ProductCard product={product} />
          </Reveal>
        ))}
        <div className="flex w-6 flex-shrink-0 items-center justify-center sm:w-10 lg:w-16" aria-hidden />
      </div>

      <div className="container-page mt-10">
        <Link to="/products" className="link-underline text-sm font-medium text-paper-muted hover:text-paper">
          View all products →
        </Link>
      </div>
    </section>
  );
}
