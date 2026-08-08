import { Link } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/data/types";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { PriceTag } from "@/components/ui/PriceTag";
import { TiltCard } from "@/components/ui/TiltCard";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
  const isViolet = product.accent === "violet";

  return (
    <motion.article
      className="group relative flex flex-col"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <TiltCard
        className={cn(
          "rounded-sm shadow-none transition-shadow duration-500",
          isViolet ? "group-hover:shadow-elevate-violet" : "group-hover:shadow-elevate",
        )}
      >
        <Link
          to={`/product/${product.slug}`}
          className={cn(
            "relative block aspect-[4/5] overflow-hidden rounded-sm border bg-ink-800 transition-colors duration-500",
            isViolet ? "border-ink-border group-hover:border-violet/40" : "border-ink-border group-hover:border-phosphor/40",
          )}
          aria-label={`View ${product.name}`}
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ duration: 0.7, ease: EASE }}
            className="h-full w-full"
          >
            <PatternPreview pattern={product.pattern} accent={product.accent} className="h-full w-full" />
          </motion.div>

          {/* top scrim keeps badges legible over any pattern; bottom scrim grounds the CTA */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-transparent to-ink-950/85" />

          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
            {product.isNew && (
              <span className="rounded-[2px] bg-phosphor px-2 py-[5px] text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-ink-950">
                New
              </span>
            )}
            {product.tags.includes("bestseller") && (
              <span className="rounded-[2px] border border-white/20 bg-ink-950/70 px-2 py-[5px] text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-paper backdrop-blur-sm">
                Bestseller
              </span>
            )}
          </div>

          <motion.button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            whileTap={{ scale: 0.88 }}
            aria-pressed={wished}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={cn(
              "absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300",
              wished
                ? "border-phosphor/50 bg-ink-950/70 text-phosphor"
                : "border-white/15 bg-ink-950/60 text-paper hover:border-phosphor/60 hover:text-phosphor",
            )}
          >
            <Heart className={cn("h-4 w-4 transition-transform duration-300", wished && "fill-phosphor text-phosphor")} />
          </motion.button>

          <motion.div
            variants={{ rest: { opacity: 0, y: 10 }, hover: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-x-4 bottom-4"
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className="group/cta flex w-full items-center justify-center gap-2 rounded-full bg-paper py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink-950 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:rotate-90" />
              Add to Cart
            </button>
          </motion.div>
        </Link>
      </TiltCard>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.14em] text-paper-dim">{product.type}</p>
          <Link to={`/product/${product.slug}`} className="link-underline">
            <h3
              className={cn(
                "mt-1 truncate font-display text-lg font-medium text-paper transition-colors duration-300",
                isViolet ? "group-hover:text-violet" : "group-hover:text-phosphor",
              )}
            >
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-1 text-sm text-paper-muted">{product.tagline}</p>
        </div>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} className="flex-col items-end gap-0 pt-1" />
      </div>
    </motion.article>
  );
}
