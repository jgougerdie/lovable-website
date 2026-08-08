import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const quickLinks = [
  { label: "Video Effects", to: "/products/video-effects" },
  { label: "Motion Graphics", to: "/products/motion-graphics" },
  { label: "Transitions", to: "/products/transitions" },
  { label: "Presets", to: "/products/presets" },
  { label: "Bundles", to: "/bundles" },
];

const panelStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
};

const panelItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.type.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (!results.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => (s + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => (s - 1 + results.length) % results.length);
      } else if (e.key === "Enter") {
        const target = results[selected];
        if (target) {
          onClose();
          navigate(`/product/${target.slug}`);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, results, selected, navigate]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE } }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed inset-0 z-[80] bg-ink-950/95 backdrop-blur-xl"
        >
          <motion.div
            variants={panelStagger}
            initial="hidden"
            animate="show"
            className="container-page flex h-full flex-col pt-28"
          >
            <motion.p variants={panelItem} className="eyebrow mb-4">
              Search PHOSPHOR
            </motion.p>

            <motion.div
              variants={panelItem}
              className="flex items-center justify-between gap-4 border-b border-ink-border pb-6 transition-colors duration-500 ease-cinematic focus-within:border-phosphor/50"
            >
              <div className="flex flex-1 items-center gap-4">
                <Search className="h-6 w-6 flex-shrink-0 text-paper-dim" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search transitions, presets, VFX packs…"
                  className="w-full bg-transparent font-display text-2xl text-paper placeholder:text-paper-dim focus:outline-none sm:text-4xl"
                />
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-paper hover:bg-ink-800"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </motion.div>

            <motion.div variants={panelItem} className="mt-6 flex-1 overflow-y-auto pb-16">
              {!query.trim() && (
                <div className="flex flex-col gap-6">
                  <p className="text-sm text-paper-dim">Jump straight to a category, or start typing to search the catalog.</p>
                  <div className="flex flex-wrap gap-2.5">
                    {quickLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={onClose}
                        className="group inline-flex items-center gap-1.5 rounded-full border border-ink-border-strong px-4 py-2 text-sm text-paper-muted transition-all duration-300 ease-cinematic hover:border-phosphor/50 hover:text-paper"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-300 ease-cinematic group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.length === 0 && query.trim() && (
                <p className="text-paper-dim">No products found for &ldquo;{query}&rdquo;.</p>
              )}

              {results.length > 0 && (
                <p className="mb-2 text-xs text-paper-dim">
                  {String(results.length).padStart(2, "0")} result{results.length === 1 ? "" : "s"}
                </p>
              )}

              <ul role="listbox" className="flex flex-col divide-y divide-ink-border">
                <AnimatePresence initial={false}>
                  {results.map((p, i) => (
                    <motion.li
                      key={p.id}
                      role="option"
                      aria-selected={i === selected}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <Link
                        to={`/product/${p.slug}`}
                        onClick={onClose}
                        onMouseEnter={() => setSelected(i)}
                        className={cn(
                          "group flex items-center gap-5 rounded-xl px-3 py-5 transition-colors duration-300 ease-cinematic",
                          i === selected ? "bg-ink-800/60" : "hover:bg-ink-800/30",
                        )}
                      >
                        <span className="font-body text-xs tabular-nums text-paper-dim">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "h-8 w-px flex-shrink-0 origin-center bg-current transition-transform duration-300 ease-cinematic",
                            p.accent === "violet" ? "text-violet" : "text-phosphor",
                            i === selected ? "scale-y-100" : "scale-y-50 group-hover:scale-y-100",
                          )}
                        />
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block truncate font-display text-lg transition-all duration-300 ease-cinematic group-hover:translate-x-1",
                              i === selected ? "translate-x-1 text-paper" : "text-paper",
                            )}
                          >
                            {p.name}
                          </span>
                          <span className="block text-sm text-paper-dim">{p.type}</span>
                        </span>
                        <span className="flex flex-shrink-0 items-center gap-3">
                          <span className="font-display text-paper-muted">{formatPrice(p.price)}</span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 ease-cinematic group-hover:translate-x-0 group-hover:opacity-100",
                              i === selected && "translate-x-0 text-phosphor opacity-100",
                            )}
                          />
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </motion.div>

            {results.length > 0 && (
              <motion.div
                variants={panelItem}
                className="hidden items-center gap-5 border-t border-ink-border py-4 text-xs text-paper-dim sm:flex"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="rounded border border-ink-border-strong px-1.5 py-0.5">↑</span>
                  <span className="rounded border border-ink-border-strong px-1.5 py-0.5">↓</span>
                  to navigate
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CornerDownLeft className="h-3.5 w-3.5" /> to select
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="rounded border border-ink-border-strong px-1.5 py-0.5">esc</span> to close
                </span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
