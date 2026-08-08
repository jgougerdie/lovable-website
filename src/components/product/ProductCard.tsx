import { Link } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/data/types";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { PriceTag } from "@/components/ui/PriceTag";
import { TiltCard } from "@/components/ui/TiltCard";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);

  return (
    <motion.article
      className="group relative flex flex-col"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <TiltCard className="rounded-sm shadow-none transition-shadow duration-500 group-hover:shadow-elevate">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-sm border border-ink-border bg-ink-800"
        aria-label={`View ${product.name}`}
      >
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <PatternPreview pattern={product.pattern} accent={product.accent} className="h-full w-full" />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-70" />

        <div className="absolute left-4 top-4 flex gap-2">
          {product.isNew && (
            <span className="rounded-full bg-phosphor px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-950">
              New
            </span>
          )}
          {product.tags.includes("bestseller") && (
            <span className="rounded-full border border-white/20 bg-ink-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-paper backdrop-blur-sm">
              Bestseller
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/60 text-paper backdrop-blur-sm transition-colors duration-300 hover:border-phosphor/60 hover:text-phosphor"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-phosphor text-phosphor")} />
        </button>

        <motion.div
          variants={{ rest: { opacity: 0, y: 8 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3 }}
          className="absolute inset-x-4 bottom-4"
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-paper/95 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink-950 backdrop-blur transition-transform hover:scale-[1.02]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </motion.div>
      </Link>
      </TiltCard>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.14em] text-paper-dim">{product.type}</p>
          <Link to={`/product/${product.slug}`} className="link-underline">
            <h3 className="mt-1 truncate font-display text-lg font-medium text-paper">{product.name}</h3>
          </Link>
          <p className="mt-1 line-clamp-1 text-sm text-paper-muted">{product.tagline}</p>
        </div>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} className="flex-col items-end gap-0 pt-1" />
      </div>
    </motion.article>
  );
}
