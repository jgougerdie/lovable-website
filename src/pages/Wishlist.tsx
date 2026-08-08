import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { PatternPreview } from "@/components/ui/PatternPreview";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";

export default function Wishlist() {
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-32 pb-24">
      <PageMeta title="Wishlist" description="Products you've saved for later." />

      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-5">Saved</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-display text-display-lg font-medium uppercase text-paper">Your Wishlist</h1>
            {items.length > 0 && (
              <span className="pb-1 text-sm text-paper-dim">
                {items.length} {items.length === 1 ? "item" : "items"} saved
              </span>
            )}
          </div>
        </Reveal>

        {items.length === 0 ? (
          <Reveal delay={0.08} className="mt-16">
            <div className="relative overflow-hidden rounded-2xl border border-ink-border">
              <div className="absolute inset-0">
                <PatternPreview pattern="particles" accent="phosphor" className="h-full w-full opacity-60" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/75 to-ink-950/95" />

              <div className="relative flex flex-col items-center gap-6 px-6 py-28 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink-border-strong bg-ink-950/60 text-phosphor backdrop-blur-md">
                  <Heart className="h-6 w-6" />
                </span>
                <div className="space-y-2">
                  <p className="font-display text-xl text-paper">Nothing saved yet</p>
                  <p className="mx-auto max-w-sm text-sm leading-relaxed text-paper-muted">
                    Browse the catalog and tap the heart on anything you like — it&rsquo;ll land here so you can
                    come back to it later.
                  </p>
                </div>
                <Link to="/products" className="btn-primary">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {categories.slice(0, 4).map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products/${cat.slug}`}
                      className="rounded-full border border-ink-border-strong bg-ink-950/50 px-3.5 py-1.5 text-xs text-paper-muted backdrop-blur-sm transition-colors duration-300 hover:border-phosphor/50 hover:text-phosphor"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((product, i) => (
              <Reveal key={product.id} delay={Math.min(i * 0.04, 0.24)}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
