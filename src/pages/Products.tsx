import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X, ChevronDown, SearchX } from "lucide-react";
import { PageMeta } from "@/components/layout/PageMeta";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import type { CategorySlug } from "@/data/types";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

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
  const resultsRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const activeCategory = category ?? null;
  const currentCategoryMeta = categories.find((c) => c.slug === activeCategory);

  const inCategory = useMemo(
    () => (activeCategory ? products.filter((p) => p.category === activeCategory) : products),
    [activeCategory],
  );

  const filtered = useMemo(() => {
    let list = [...inCategory];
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
  }, [inCategory, query, sort]);

  const resultsKey = `${activeCategory ?? "all"}::${sort}::${query.trim().toLowerCase()}`;

  // Smoothly bring the results back into frame whenever the scope changes —
  // skip on first paint so the page doesn't jump on load.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeCategory]);

  const clearAll = () => {
    setQuery("");
    setSearchParams({});
  };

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
          {currentCategoryMeta ? (
            <p className="mt-4 max-w-xl text-paper-muted">{currentCategoryMeta.description}</p>
          ) : (
            <p className="mt-4 max-w-xl text-paper-muted">
              Every effect, transition and grade in the PHOSPHOR library, in one shelf.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-ink-border bg-ink-900/60 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-center gap-3 rounded-full border border-ink-border bg-ink-950/40 px-4 py-2.5 transition-colors duration-300 focus-within:border-phosphor/50 sm:w-80">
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
              {query && (
                <button
                  type="button"
                  onClick={clearAll}
                  aria-label="Clear search"
                  className="text-paper-dim transition-colors hover:text-paper"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-ink-border px-4 py-2.5 text-sm text-paper-muted transition-colors duration-300 hover:border-phosphor/40 hover:text-paper lg:hidden"
                aria-expanded={filtersOpen}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Categories
              </button>
              <label className="relative flex items-center gap-2 text-sm text-paper-muted">
                <span className="hidden sm:inline">Sort by</span>
                <span className="relative inline-flex items-center">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="appearance-none rounded-full border border-ink-border bg-ink-950/40 py-2.5 pl-4 pr-9 text-sm text-paper transition-colors duration-300 hover:border-phosphor/40 focus:outline-none focus-visible:outline-2 focus-visible:outline-phosphor"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.key} value={o.key} className="bg-ink-900 text-paper">
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-paper-dim" />
                </span>
              </label>
            </div>
          </div>
        </Reveal>

        {(activeCategory || query) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeCategory && currentCategoryMeta && (
              <Link
                to="/products"
                className="flex items-center gap-1.5 rounded-full border border-ink-border-strong bg-ink-800 px-3 py-1.5 text-xs text-paper transition-colors hover:border-phosphor/40"
              >
                {currentCategoryMeta.name}
                <X className="h-3 w-3" />
              </Link>
            )}
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSearchParams({});
                }}
                className="flex items-center gap-1.5 rounded-full border border-ink-border-strong bg-ink-800 px-3 py-1.5 text-xs text-paper transition-colors hover:border-phosphor/40"
              >
                “{query}”
                <X className="h-3 w-3" />
              </button>
            )}
            {(activeCategory || query) && (
              <button
                type="button"
                onClick={clearAll}
                className="px-2 text-xs text-paper-dim underline-offset-4 transition-colors hover:text-paper hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        )}

        <div ref={resultsRef} className="mt-8 grid gap-10 scroll-mt-32 lg:grid-cols-[220px,1fr]">
          <aside className={cn("lg:sticky lg:top-32 lg:block lg:self-start", filtersOpen ? "block" : "hidden")}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">Categories</h2>
            <ul className="mt-4 flex flex-col gap-1 border-l border-ink-border">
              <li>
                <Link
                  to="/products"
                  className={cn(
                    "-ml-px flex items-center justify-between border-l-2 py-2 pl-4 pr-2 text-sm transition-colors",
                    !activeCategory
                      ? "border-phosphor text-paper"
                      : "border-transparent text-paper-muted hover:border-ink-border-strong hover:text-paper",
                  )}
                >
                  All Products
                  <span className="text-xs text-paper-dim">{products.length}</span>
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/products/${cat.slug}`}
                    className={cn(
                      "-ml-px flex items-center justify-between border-l-2 py-2 pl-4 pr-2 text-sm transition-colors",
                      activeCategory === cat.slug
                        ? "border-phosphor text-paper"
                        : "border-transparent text-paper-muted hover:border-ink-border-strong hover:text-paper",
                    )}
                  >
                    {cat.name}
                    <span className="text-xs text-paper-dim">
                      {products.filter((p) => p.category === cat.slug).length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.14em] text-paper-dim">
              Showing <span className="text-paper">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "product" : "products"}
              {activeCategory || query ? <> of {inCategory.length}</> : null}
            </p>

            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-ink-border py-28 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-ink-border bg-ink-800 text-paper-dim">
                    <SearchX className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-display text-lg text-paper">No matches found</p>
                    <p className="max-w-sm text-sm text-paper-muted">
                      {query
                        ? <>Nothing in {currentCategoryMeta ? currentCategoryMeta.name.toLowerCase() : "the catalog"} matches “{query}”.</>
                        : "Try a different category or clear your filters."}
                    </p>
                  </div>
                  <button type="button" onClick={clearAll} className="btn-secondary">
                    <X className="h-4 w-4" />
                    Clear filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={resultsKey}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filtered.map((product, i) => (
                    <Reveal key={product.id} delay={Math.min(i * 0.03, 0.24)}>
                      <ProductCard product={product} />
                    </Reveal>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
