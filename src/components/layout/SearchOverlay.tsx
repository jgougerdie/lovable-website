import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.type.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-ink-950/95 backdrop-blur-xl"
        >
          <div className="container-page flex h-full flex-col pt-28">
            <div className="flex items-center justify-between gap-4 border-b border-ink-border pb-6">
              <div className="flex flex-1 items-center gap-4">
                <Search className="h-6 w-6 text-paper-dim" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search transitions, presets, VFX packs…"
                  className="w-full bg-transparent font-display text-2xl text-paper placeholder:text-paper-dim focus:outline-none sm:text-4xl"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-paper hover:bg-ink-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 flex-1 overflow-y-auto pb-16">
              {results.length === 0 && query.trim() && (
                <p className="text-paper-dim">No products found for &ldquo;{query}&rdquo;.</p>
              )}
              <ul className="flex flex-col divide-y divide-ink-border">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/product/${p.slug}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-6 py-5 transition-colors hover:text-phosphor"
                    >
                      <div>
                        <p className="font-display text-lg text-paper">{p.name}</p>
                        <p className="text-sm text-paper-dim">{p.type}</p>
                      </div>
                      <span className="font-display text-paper-muted">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
