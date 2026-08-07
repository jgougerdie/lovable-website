import { Link } from "react-router-dom";
import { PageMeta } from "@/components/layout/PageMeta";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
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
          <h1 className="font-display text-display-lg font-medium uppercase text-paper">Your Wishlist</h1>
        </Reveal>

        {items.length === 0 ? (
          <div className="mt-16 flex flex-col items-start gap-4">
            <p className="text-paper-muted">Nothing saved yet. Browse the catalog and tap the heart on anything you like.</p>
            <Link to="/products" className="btn-secondary">
              Explore Products
            </Link>
          </div>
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
