import { useParams, Link, Navigate } from "react-router-dom";
import { Heart, Play, ShieldCheck, Download, RefreshCw, Monitor, FileText, Layers, Cpu, ArrowRight } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { PriceTag } from "@/components/ui/PriceTag";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

const specs = (product: NonNullable<ReturnType<typeof getProductBySlug>>) => [
  { label: "Compatibility", value: product.compatibility.join(", "), icon: Monitor },
  { label: "File Formats", value: product.formats.join(", "), icon: FileText },
  { label: "Version", value: product.version, icon: Layers },
  { label: "Requirements", value: product.requirements, icon: Cpu },
];

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  if (!product) return <Navigate to="/products" replace />;

  const wished = isWishlisted(product.id);
  const related = getRelatedProducts(product);
  const categoryMeta = categories.find((c) => c.slug === product.category);
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : null;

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

              {/* corner registration marks — cinematic frame reference */}
              <div className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-white/25" />
              <div className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-white/25" />
              <div className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-white/25" />
              <div className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-white/25" />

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
              <div className="relative mt-8 overflow-hidden rounded-xl border border-ink-border bg-ink-800/40 p-6">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(79,226,255,0.5), transparent)" }}
                />
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
                      {discount !== null && (
                        <span className="rounded-full bg-phosphor/10 px-2.5 py-1 text-xs font-semibold text-phosphor">
                          Save {discount}%
                        </span>
                      )}
                    </div>
                    <span className="mt-1.5 block text-sm text-paper-dim">{product.itemCount}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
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

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-border pt-5 text-xs text-paper-dim">
                  <span className="flex items-center gap-1.5">
                    <Download className="h-3.5 w-3.5 text-phosphor" />
                    Instant download
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-phosphor" />
                    Commercial license
                  </span>
                  <span className="flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-phosphor" />
                    Free lifetime updates
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-10 max-w-xl leading-relaxed text-paper-muted">{product.description}</p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 border-t border-ink-border pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                  What&rsquo;s Included
                </h2>
                <ul className="mt-5 flex flex-col">
                  {product.whatsIncluded.map((item, i) => (
                    <li
                      key={item}
                      className="group flex items-center gap-4 border-b border-ink-border py-3.5 first:pt-0 last:border-b-0"
                    >
                      <span className="font-display text-xs tabular-nums text-paper-dim transition-colors duration-300 group-hover:text-phosphor">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-sm text-paper-muted transition-colors duration-300 group-hover:text-paper">
                        {item}
                      </span>
                      <ShieldCheck className="h-4 w-4 flex-shrink-0 text-phosphor" />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 border-t border-ink-border pt-8">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                  Specification
                </h2>
                <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {specs(product).map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="rounded-lg border border-ink-border bg-ink-900/40 p-4 transition-colors duration-300 hover:border-ink-border-strong"
                    >
                      <dt className="flex items-center gap-2 text-xs text-paper-dim">
                        <Icon className="h-3.5 w-3.5 text-phosphor" />
                        {label}
                      </dt>
                      <dd className="mt-1.5 text-sm text-paper">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28 border-t border-ink-border pt-16" aria-labelledby="related-heading">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">Complete The Kit</p>
                <h2 id="related-heading" className="font-display text-display-md font-medium uppercase text-paper">
                  You Might Also Need
                </h2>
              </div>
              {categoryMeta && (
                <Link
                  to={`/products/${categoryMeta.slug}`}
                  className="link-underline flex items-center gap-1.5 text-sm text-paper-muted hover:text-paper"
                >
                  View all {categoryMeta.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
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
