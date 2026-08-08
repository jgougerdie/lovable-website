import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SearchOverlay } from "./SearchOverlay";

const navLinks = [
  { label: "Products", to: "/products" },
  { label: "Video Effects", to: "/products/video-effects" },
  { label: "Motion Graphics", to: "/products/motion-graphics" },
  { label: "Transitions", to: "/products/transitions" },
  { label: "Presets", to: "/products/presets" },
  { label: "Bundles", to: "/bundles" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const MotionLink = motion(Link);

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, openCart, wishlist } = useStore();
  const location = useLocation();

  // Scroll-driven chrome: continuous interpolation rather than a hard
  // threshold snap, smoothed with a spring so trackpad/wheel jumps settle.
  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 300, damping: 42, mass: 0.4 });
  const headerBg = useTransform(smoothScroll, [0, 140], ["rgba(5,5,6,0)", "rgba(5,5,6,0.86)"]);
  const headerBorder = useTransform(smoothScroll, [0, 140], ["rgba(255,255,255,0)", "rgba(255,255,255,0.08)"]);
  const headerBlur = useTransform(smoothScroll, [0, 140], [0, 18]);
  const headerHeight = useTransform(smoothScroll, [0, 140], [84, 68]);
  const backdropFilter = useMotionTemplate`blur(${headerBlur}px)`;

  // Sliding pill indicator behind the active/hovered nav link.
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [hoverRect, setHoverRect] = useState<Rect | null>(null);
  const [activeRect, setActiveRect] = useState<Rect | null>(null);

  const measure = (el: HTMLElement | null): Rect | null => {
    const parent = navRef.current;
    if (!el || !parent) return null;
    const p = parent.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { left: r.left - p.left, top: r.top - p.top, width: r.width, height: r.height };
  };

  useLayoutEffect(() => {
    const match = navLinks
      .filter((l) => location.pathname === l.to || location.pathname.startsWith(`${l.to}/`))
      .sort((a, b) => b.to.length - a.to.length)[0];
    setActiveRect(measure(match ? linkRefs.current[match.to] : null));

    const onResize = () => {
      setActiveRect(measure(match ? linkRefs.current[match.to] : null));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [location.pathname]);

  const indicatorRect = hoverRect ?? activeRect;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        style={{ backgroundColor: headerBg, borderColor: headerBorder, backdropFilter, WebkitBackdropFilter: backdropFilter }}
        className="fixed inset-x-0 top-0 z-50 border-b"
      >
        <motion.div style={{ height: headerHeight }} className="container-page flex items-center justify-between">
          <Link to="/" className="group flex items-center" aria-label="PHOSPHOR home">
            <span className="font-display text-xl font-semibold tracking-[0.02em] text-paper">
              PHOS<span className="text-phosphor transition-colors duration-300 group-hover:text-paper">PHOR</span>
            </span>
            <span
              aria-hidden
              className="ml-2 h-1.5 w-1.5 rounded-full bg-phosphor shadow-[0_0_10px_2px_rgba(79,226,255,0.55)] animate-pulse-glow"
            />
          </Link>

          <nav
            ref={navRef}
            onMouseLeave={() => setHoverRect(null)}
            className="relative hidden items-center lg:flex"
            aria-label="Primary"
          >
            <motion.div
              aria-hidden
              className="pointer-events-none absolute rounded-full bg-ink-800/90"
              initial={false}
              animate={{
                left: indicatorRect?.left ?? 0,
                top: indicatorRect?.top ?? 0,
                width: indicatorRect?.width ?? 0,
                height: indicatorRect?.height ?? 0,
                opacity: indicatorRect ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 520, damping: 38, mass: 0.5 }}
            />
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                ref={(el) => {
                  linkRefs.current[link.to] = el;
                }}
                onMouseEnter={(e) => setHoverRect(measure(e.currentTarget))}
                className={({ isActive }) =>
                  cn(
                    "relative z-10 rounded-full px-4 py-2 text-sm font-medium text-paper-muted transition-all duration-300 ease-cinematic hover:-translate-y-0.5 hover:text-paper",
                    isActive && "text-paper",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group flex h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper"
            >
              <Search className="h-[18px] w-[18px] transition-transform duration-300 ease-cinematic group-hover:scale-110" />
            </motion.button>

            <MotionLink
              to="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative hidden h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper sm:flex"
            >
              <Heart className="h-[18px] w-[18px] transition-transform duration-300 ease-cinematic group-hover:scale-110" />
              <AnimatePresence>
                {wishlist.length > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-phosphor"
                  />
                )}
              </AnimatePresence>
            </MotionLink>

            <motion.button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${cartCount} items`}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative flex h-10 w-10 items-center justify-center rounded-full text-paper-muted transition-colors duration-300 hover:bg-ink-800 hover:text-paper"
            >
              <ShoppingBag className="h-[18px] w-[18px] transition-transform duration-300 ease-cinematic group-hover:scale-110" />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 22 }}
                    className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-phosphor px-1 text-[10px] font-semibold text-ink-950"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <MagneticButton strength={0.25} className="ml-2 hidden md:inline-flex">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-ink-950 transition-transform duration-300 ease-cinematic hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore Products
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-cinematic group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </MagneticButton>

            <motion.button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              whileTap={{ scale: 0.92 }}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-paper transition-colors hover:bg-ink-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            initial={{ clipPath: "circle(0% at 94% 6%)" }}
            animate={{ clipPath: "circle(150% at 94% 6%)" }}
            exit={{ clipPath: "circle(0% at 94% 6%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[70] bg-ink-950/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-page flex h-[76px] items-center justify-between">
              <span className="font-display text-xl font-semibold text-paper">
                PHOS<span className="text-phosphor">PHOR</span>
              </span>
              <motion.button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex h-10 w-10 items-center justify-center rounded-full text-paper hover:bg-ink-800"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>
            <nav className="container-page mt-8 flex flex-col" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: EASE }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between gap-4 border-b border-ink-border py-5"
                  >
                    <span className="font-display text-3xl font-medium text-paper transition-colors duration-300 ease-cinematic group-hover:text-phosphor">
                      {link.label}
                    </span>
                    <span className="font-body text-xs tabular-nums text-paper-dim transition-colors duration-300 ease-cinematic group-hover:text-phosphor">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * navLinks.length, duration: 0.5, ease: EASE }}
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
