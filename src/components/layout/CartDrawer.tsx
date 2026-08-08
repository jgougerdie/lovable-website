import { Link } from "react-router-dom";
import { Minus, Plus, X, ArrowRight, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { PatternPreview } from "@/components/ui/PatternPreview";

const EASE = [0.16, 1, 0.3, 1] as const;

export function CartDrawer() {
  const { cart, isCartOpen, closeCart, setQuantity, removeFromCart, cartTotal } = useStore();
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] bg-ink-950/70 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col border-l border-ink-border bg-ink-900"
          >
            <div className="flex items-center justify-between border-b border-ink-border px-6 py-6">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-xl text-paper">Your Cart</h2>
                {itemCount > 0 && (
                  <span className="rounded-full border border-phosphor/30 bg-phosphor/10 px-2 py-0.5 text-xs font-medium text-phosphor">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border border-ink-border">
                  <PatternPreview pattern="particles" accent="phosphor" className="h-full w-full" />
                </div>
                <div className="space-y-2">
                  <p className="font-display text-lg text-paper">Your cart is empty</p>
                  <p className="mx-auto max-w-[240px] text-sm leading-relaxed text-paper-dim">
                    Browse the shelf and add tools that fit the shot you&rsquo;re chasing.
                  </p>
                </div>
                <Link to="/products" onClick={closeCart} className="btn-secondary">
                  Explore Products
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-6">
                  <AnimatePresence initial={false} mode="popLayout">
                    {cart.map((line) => (
                      <motion.li
                        key={line.product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24, transition: { duration: 0.25, ease: EASE } }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="group -mx-2 flex gap-4 border-b border-ink-border px-2 py-6 transition-colors duration-300 first:pt-0"
                      >
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-sm ring-1 ring-inset ring-white/[0.06]">
                          <PatternPreview
                            pattern={line.product.pattern}
                            accent={line.product.accent}
                            className="h-full w-full"
                            animated={false}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between gap-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-sm text-paper">{line.product.name}</p>
                              <p className="mt-0.5 text-xs uppercase tracking-[0.08em] text-paper-dim">
                                {line.product.type}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(line.product.id)}
                              aria-label={`Remove ${line.product.name}`}
                              className="text-paper-dim transition-colors duration-200 hover:text-phosphor"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex items-end justify-between">
                            <div className="flex items-center gap-2.5 rounded-full border border-ink-border px-1 py-1">
                              <button
                                type="button"
                                onClick={() => setQuantity(line.product.id, line.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-paper-muted transition-colors duration-200 hover:bg-ink-700 hover:text-paper"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-4 text-center text-sm tabular-nums text-paper">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity(line.product.id, line.quantity + 1)}
                                aria-label="Increase quantity"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-paper-muted transition-colors duration-200 hover:bg-ink-700 hover:text-paper"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <div className="text-right">
                              <span className="block font-display text-sm text-paper">
                                {formatPrice(line.product.price * line.quantity)}
                              </span>
                              {line.quantity > 1 && (
                                <span className="block text-[0.6875rem] text-paper-dim">
                                  {formatPrice(line.product.price)} each
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-ink-border bg-ink-950/40 px-6 py-6">
                  <div className="mb-5 flex items-end justify-between">
                    <div>
                      <span className="block text-xs uppercase tracking-[0.14em] text-paper-dim">
                        Subtotal &middot; {itemCount} {itemCount === 1 ? "item" : "items"}
                      </span>
                      <span className="mt-1 block font-display text-2xl text-paper">{formatPrice(cartTotal)}</span>
                    </div>
                  </div>
                  <button type="button" className="btn-primary group w-full">
                    Checkout
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-cinematic group-hover:translate-x-1" />
                  </button>
                  <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-paper-dim">
                    <ShieldCheck className="h-3.5 w-3.5 text-phosphor/70" />
                    Instant digital delivery, licensed for immediate download.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
