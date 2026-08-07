import { useParams, Link, Navigate } from "react-router-dom";
import { Heart, Play, ShieldCheck } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { PriceTag } from "@/components/ui/PriceTag";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  if (!product) return <Navigate to="/products" replace />;

  const wished = isWishlisted(product.id);
  const related = getRelatedProducts(product);

  return (
    <div className="pt-32 pb-24">
      <PageMeta title={product.name} description={product.tagline} />

      <div className="container-page">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-paper-dim">
          <Link to="/products" className="hover:text-paper">
            Products
          </Link>
          <span>/</span>
          <Link to={`/products/${product.category}`} className="hover:text-paper">
            {product.type}
          </Link>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-sm border border-ink-border">
              <PatternPreview pattern={product.pattern} accent={product.accent} className="h-full w-full" />
              <button
                type="button"
                className="absolute inset-0 flex items-center justify-center"
                aria-label={`Play preview for ${product.name}`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-ink-950/60 text-paper backdrop-blur-md transition-transform duration-300 hover:scale-110">
                  <Play className="h-5 w-5 translate-x-[2px]" />
                </span>
              </button>
              {product.isNew && (
                <span className="absolute left-5 top-5 rounded-full bg-phosphor px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-950">
                  New
                </span>
              )}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-4">{product.type}</p>
              <h1 className="font-display text-display-md font-medium text-paper sm:text-display-lg">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-paper-muted">{product.tagline}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 flex items-center gap-6">
                <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
                <span className="text-sm text-paper-dim">{product.itemCount}</span>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <button type="button" onClick={() => addToCart(product)} className="btn-primary">
                    Add to Cart
                  </button>
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={wished}
                  className="btn-secondary"
                >
                  <Heart className={cn("h-4 w-4", wished && "fill-phosphor text-phosphor")} />
                  {wished ? "Wishlisted" : "Add to Wishlist"}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-10 max-w-xl leading-relaxed text-paper-muted">{product.description}</p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-10 border-t border-ink-border pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                  What&rsquo;s Included
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {product.whatsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-paper-muted">
                      <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-phosphor" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink-border pt-8 text-sm">
                <div>
                  <dt className="text-paper-dim">Compatibility</dt>
                  <dd className="mt-1 text-paper">{product.compatibility.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-paper-dim">File Formats</dt>
                  <dd className="mt-1 text-paper">{product.formats.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-paper-dim">Version</dt>
                  <dd className="mt-1 text-paper">{product.version}</dd>
                </div>
                <div>
                  <dt className="text-paper-dim">Requirements</dt>
                  <dd className="mt-1 text-paper">{product.requirements}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-display text-display-md font-medium uppercase text-paper">
              You Might Also Need
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i * 0.05, 0.2)}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
