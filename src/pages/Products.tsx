import { useMemo, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import type { CategorySlug } from "@/data/types";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
];

export default function Products() {
  const { category } = useParams<{ category?: CategorySlug }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCategory = category ?? null;
  const currentCategoryMeta = categories.find((c) => c.slug === activeCategory);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory) {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.type.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [activeCategory, query, sort]);

  return (
    <div className="pt-40 pb-24">
      <PageMeta
        title={currentCategoryMeta ? currentCategoryMeta.name : "All Products"}
        description="Browse the full PHOSPHOR catalog of video effects, motion graphics, transitions, presets and overlays."
      />

      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-5">{currentCategoryMeta ? currentCategoryMeta.name : "The Full Catalog"}</p>
          <h1 className="font-display text-display-md font-medium uppercase text-paper sm:text-display-lg">
            {currentCategoryMeta ? currentCategoryMeta.name : "All Products"}
          </h1>
          {currentCategoryMeta && (
            <p className="mt-4 max-w-xl text-paper-muted">{currentCategoryMeta.description}</p>
          )}
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 border-y border-ink-border py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 rounded-full border border-ink-border px-4 py-2.5 sm:w-80">
            <Search className="h-4 w-4 flex-shrink-0 text-paper-dim" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchParams(e.target.value ? { q: e.target.value } : {});
              }}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-paper placeholder:text-paper-dim focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-ink-border px-4 py-2.5 text-sm text-paper-muted hover:text-paper lg:hidden"
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Categories
            </button>
            <label className="flex items-center gap-2 text-sm text-paper-muted">
              <span className="hidden sm:inline">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-ink-border bg-ink-900 px-4 py-2.5 text-sm text-paper focus:outline-none focus-visible:outline-2 focus-visible:outline-phosphor"
              >
                {sortOptions.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[220px,1fr]">
          <aside className={cn("lg:block", filtersOpen ? "block" : "hidden")}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">Categories</h2>
            <ul className="mt-4 flex flex-col gap-1">
              <li>
                <Link
                  to="/products"
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm transition-colors",
                    !activeCategory ? "bg-ink-800 text-paper" : "text-paper-muted hover:text-paper",
                  )}
                >
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products/${cat.slug}`}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm transition-colors",
                      activeCategory === cat.slug ? "bg-ink-800 text-paper" : "text-paper-muted hover:text-paper",
                    )}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-24 text-center">
                <p className="text-paper-muted">No products match your search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSearchParams({});
                  }}
                  className="btn-secondary"
                >
                  <X className="h-4 w-4" />
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product, i) => (
                  <Reveal key={product.id} delay={Math.min(i * 0.03, 0.24)}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
