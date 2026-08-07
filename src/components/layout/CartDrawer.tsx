import { Link } from "react-router-dom";
import { Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { PatternPreview } from "@/components/ui/PatternPreview";

export function CartDrawer() {
  const { cart, isCartOpen, closeCart, setQuantity, removeFromCart, cartTotal } = useStore();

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
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col border-l border-ink-border bg-ink-900"
          >
            <div className="flex items-center justify-between border-b border-ink-border px-6 py-6">
              <h2 className="font-display text-xl text-paper">Your Cart</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center rounded-full text-paper hover:bg-ink-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-paper-muted">Your cart is empty.</p>
                <Link to="/products" onClick={closeCart} className="btn-secondary">
                  Explore Products
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-6">
                  {cart.map((line) => (
                    <li key={line.product.id} className="flex gap-4 border-b border-ink-border py-6">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-sm">
                        <PatternPreview
                          pattern={line.product.pattern}
                          accent={line.product.accent}
                          className="h-full w-full"
                          animated={false}
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-sm text-paper">{line.product.name}</p>
                            <p className="text-xs text-paper-dim">{line.product.type}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(line.product.id)}
                            aria-label={`Remove ${line.product.name}`}
                            className="text-paper-dim hover:text-paper"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 rounded-full border border-ink-border px-2 py-1">
                            <button
                              type="button"
                              onClick={() => setQuantity(line.product.id, line.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="text-paper-muted hover:text-paper"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-4 text-center text-sm text-paper">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => setQuantity(line.product.id, line.quantity + 1)}
                              aria-label="Increase quantity"
                              className="text-paper-muted hover:text-paper"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-display text-sm text-paper">
                            {formatPrice(line.product.price * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-ink-border px-6 py-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm text-paper-muted">Subtotal</span>
                    <span className="font-display text-lg text-paper">{formatPrice(cartTotal)}</span>
                  </div>
                  <button type="button" className="btn-primary w-full">
                    Checkout
                  </button>
                  <p className="mt-3 text-center text-xs text-paper-dim">
                    Instant digital delivery. Licensed for immediate download.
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
