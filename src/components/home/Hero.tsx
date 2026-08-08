import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const EASE = [0.16, 1, 0.3, 1] as const;

const lines = ["MAKE EVERY FRAME", "FEEL CINEMATIC."];

function HeroLine({ text, delay, duration }: { text: string; delay: number; duration: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "112%", rotate: 1.5 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration, delay, ease: EASE }}
        className="block origin-bottom-left"
      >
        {text}
      </motion.span>
    </span>
  );
}

/** Small viewfinder-style corner mark — reinforces the "frame" motif of the brand. */
function CornerMark({ position, delay }: { position: "tl" | "tr" | "bl" | "br"; delay: number }) {
  const isTop = position === "tl" || position === "tr";
  const isLeft = position === "tl" || position === "bl";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute h-4 w-4 sm:h-5 sm:w-5 ${isTop ? "top-6 sm:top-8" : "bottom-6 sm:bottom-8"} ${
        isLeft ? "left-6 sm:left-10 lg:left-16" : "right-6 sm:right-10 lg:right-16"
      }`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
        className={`absolute h-px w-full bg-paper/25 ${isLeft ? "left-0 origin-left" : "right-0 origin-right"} ${isTop ? "top-0" : "bottom-0"}`}
      />
      <motion.span
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.7, delay, ease: EASE }}
        className={`absolute w-px h-full bg-paper/25 ${isTop ? "top-0 origin-top" : "bottom-0 origin-bottom"} ${isLeft ? "left-0" : "right-0"}`}
      />
    </div>
  );
}

/** Running editorial timecode — a small nod to the timeline tools this marketplace serves. */
function TimecodeReadout({ reduced }: { reduced: boolean }) {
  const [frame, setFrame] = useState(292); // 00:00:12:04 resting value

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % (24 * 3600));
    }, 1000 / 24);
    return () => clearInterval(id);
  }, [reduced]);

  const pad = (n: number) => n.toString().padStart(2, "0");
  const ff = frame % 24;
  const totalSeconds = Math.floor(frame / 24);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;

  return (
    <span className="font-display text-sm tabular-nums tracking-[0.15em] text-phosphor/80">
      00:{pad(mm)}:{pad(ss)}:{pad(ff)}
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 20 });
  const smy = useSpring(my, { stiffness: 55, damping: 20 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mx.set((e.clientX / innerWidth - 0.5) * 2);
      my.set((e.clientY / innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, prefersReducedMotion]);

  // Three depth planes: far (near-static, big blur = deep bokeh), mid (streaks/flare),
  // near (foreground orbs, most parallax + most blur = closest to lens).
  const farX = useTransform([smx, scrollYProgress], (v: number[]) => v[0] * -6);
  const farY = useTransform([smy, scrollYProgress], (v: number[]) => v[0] * -4 + v[1] * 30);
  const midX = useTransform([smx, scrollYProgress], (v: number[]) => v[0] * -20);
  const midY = useTransform([smy, scrollYProgress], (v: number[]) => v[0] * -13 + v[1] * 60);
  const nearX = useTransform([smx, scrollYProgress], (v: number[]) => v[0] * 26);
  const nearY = useTransform([smy, scrollYProgress], (v: number[]) => v[0] * 17 + v[1] * 110);
  const near2X = useTransform(nearX, (v) => v * -0.8);
  const near2Y = useTransform(nearY, (v) => v * 0.7);

  const scrollToNext = () => {
    const next = sectionRef.current?.nextElementSibling;
    next?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* Cinematic backdrop — layered depth planes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,#131318_0%,#08080a_65%)]" />

        {/* far plane: faint drifting grid, deep in frame */}
        <motion.div
          style={{ x: farX, y: farY }}
          className="absolute inset-[-10%] opacity-[0.07]"
          aria-hidden
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(244,244,242,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(244,244,242,0.5) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "radial-gradient(60% 55% at 50% 30%, black 0%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(60% 55% at 50% 30%, black 0%, transparent 75%)",
            }}
          />
        </motion.div>

        {/* mid plane: anamorphic flare + light streaks, with grain riding on top of the light */}
        <motion.div style={{ x: midX, y: midY }} className="absolute inset-0" aria-hidden>
          <div className="absolute right-[6%] top-[16%] h-40 w-40 sm:h-56 sm:w-56">
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(79,226,255,0.55) 0%, transparent 65%)", filter: "blur(18px)" }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-px w-[600%] -translate-x-1/2 -translate-y-1/2"
              style={{ background: "linear-gradient(90deg, transparent, rgba(79,226,255,0.8), transparent)", filter: "blur(0.5px)" }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-[420%] w-px -translate-x-1/2 -translate-y-1/2 opacity-40"
              style={{ background: "linear-gradient(180deg, transparent, rgba(79,226,255,0.6), transparent)" }}
            />
            <div className="absolute inset-0 bg-grain opacity-[0.18] mix-blend-overlay" />
          </div>

          <div className="absolute -left-1/4 top-[10%] h-px w-[65%] origin-left rotate-[-7deg] bg-gradient-to-r from-transparent via-phosphor/60 to-transparent blur-[1px]" />
          <div className="absolute -left-1/4 top-[20%] h-px w-[42%] origin-left rotate-[-7deg] bg-gradient-to-r from-transparent via-violet/45 to-transparent blur-[1px]" />
          <div className="absolute right-[-8%] top-[62%] h-px w-[40%] origin-right rotate-[5deg] bg-gradient-to-r from-transparent via-phosphor/35 to-transparent blur-[1px]" />
        </motion.div>

        {/* near plane: bokeh-style blurred forms, closest to the lens */}
        <motion.div
          style={{ x: nearX, y: nearY }}
          className="absolute left-[6%] top-[24%] h-64 w-64 rounded-full bg-phosphor/10 blur-[90px] animate-float"
          aria-hidden
        />
        <motion.div
          style={{ x: near2X, y: near2Y }}
          className="absolute right-[16%] top-[42%] h-72 w-72 rounded-full bg-violet/10 blur-[100px] animate-float"
          aria-hidden
        />

        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(0,0,0,0.55),transparent)]" />
      </div>

      <CornerMark position="tl" delay={0.05} />
      <CornerMark position="br" delay={0.15} />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="container-page relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
      >
        {/* Primary content column — deliberately not centered; the right column is negative space */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-3 w-px bg-phosphor" />
            <p className="eyebrow">Tools for the Next Frame</p>
          </motion.div>

          <h1 className="font-display text-display-2xl font-medium uppercase text-paper">
            <HeroLine text={lines[0]} delay={0.2} duration={1.05} />
            <HeroLine text={lines[1]} delay={0.34} duration={0.95} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
            className="mt-8 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg"
          >
            Professional video effects, motion graphics, transitions and creative assets built for editors who refuse
            to settle for ordinary.
          </motion.p>

          <div className="mt-11 flex flex-wrap items-center gap-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.78, ease: EASE }}
            >
              <MagneticButton>
                <Link to="/products" className="btn-primary group">
                  Explore Products
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
            >
              <MagneticButton>
                <Link to="/bundles" className="btn-secondary">
                  View Bundles
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
            className="mt-6 text-xs uppercase tracking-[0.16em] text-paper-dim"
          >
            Instant download &middot; Commercial license included
          </motion.p>
        </div>

        {/* Right rail — asymmetric counterweight: a vertical timeline instead of a centered strip */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          className="hidden lg:col-span-4 lg:flex lg:h-full lg:flex-col lg:items-end lg:justify-center lg:gap-8 lg:pr-2"
        >
          <div className="flex flex-col items-end gap-1.5 text-right">
            <span className="text-[10px] uppercase tracking-[0.3em] text-paper-dim">Timeline</span>
            <TimecodeReadout reduced={!!prefersReducedMotion} />
          </div>

          <div className="relative h-56 w-px bg-ink-border">
            <div className="absolute inset-0 flex flex-col justify-between py-0.5">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="ml-auto h-px bg-paper/30"
                  style={{ width: i % 4 === 0 ? "14px" : "6px", opacity: i % 4 === 0 ? 0.8 : 0.3 }}
                />
              ))}
            </div>
            <motion.span
              aria-hidden
              className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-phosphor shadow-[0_0_10px_rgba(79,226,255,0.8)]"
              animate={prefersReducedMotion ? { top: "50%" } : { top: ["4%", "94%", "4%"] }}
              transition={prefersReducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <span className="text-[10px] uppercase tracking-[0.3em] text-paper-dim [writing-mode:vertical-rl]">
            Reel 001 &mdash; Cinematic Toolkit
          </span>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        whileHover={{ y: 3 }}
        className="group absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-paper-dim transition-colors duration-300 group-hover:text-phosphor">
            Scroll
          </span>
          <div className="relative h-10 w-px overflow-hidden bg-ink-border">
            <motion.div
              animate={prefersReducedMotion ? { y: "0%" } : { y: ["-100%", "100%"] }}
              transition={prefersReducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-full bg-phosphor"
            />
          </div>
        </div>
      </motion.button>
    </section>
  );
}
