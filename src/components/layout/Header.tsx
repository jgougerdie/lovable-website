import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { SearchOverlay } from "./SearchOverlay";

const navLinks = [
  { label: "Products", to: "/products" },
  { label: "Video Effects", to: "/products/video-effects" },
  { label: "Motion Graphics", to: "/products/motion-graphics" },
  { label: "Transitions", to: "/products/transitions" },
  { label: "Presets", to: "/products/presets" },
  { label: "Bundles", to: "/bundles" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, openCart, wishlist } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-cinematic",
          scrolled ? "border-b border-ink-border bg-ink-950/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-[76px] items-center justify-between">
          <Link to="/" className="group flex items-center gap-2" aria-label="PHOSPHOR home">
            <span className="font-display text-xl font-semibold tracking-[0.02em] text-paper">
              PHOS<span className="text-phosphor">PHOR</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "link-underline text-sm font-medium text-paper-muted transition-colors duration-300 hover:text-paper",
                    isActive && "text-paper",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper sm:flex"
            >
              <span className="text-[18px] leading-none">♡</span>
              {wishlist.length > 0 && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-phosphor" />
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-phosphor px-1 text-[10px] font-semibold text-ink-950">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/products"
              className="ml-2 hidden items-center rounded-full bg-paper px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink-950 transition-transform duration-300 hover:scale-[1.03] md:inline-flex"
            >
              Explore Products
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-paper transition-colors hover:bg-ink-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-ink-950/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-page flex h-[76px] items-center justify-between">
              <span className="font-display text-xl font-semibold text-paper">
                PHOS<span className="text-phosphor">PHOR</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-paper hover:bg-ink-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="container-page mt-8 flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-ink-border py-5 font-display text-3xl font-medium text-paper"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * navLinks.length, duration: 0.4 }}
                className="mt-8 flex flex-col gap-3"
              >
                <Link
                  to="/products"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full whitespace-nowrap"
                >
                  Explore Products
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full"
                >
                  Wishlist
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
