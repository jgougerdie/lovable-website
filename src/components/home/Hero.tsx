import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const lines = ["MAKE EVERY FRAME", "FEEL CINEMATIC."];

function HeroLine({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
        className="block"
      >
        {text}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mx.set((e.clientX / innerWidth - 0.5) * 2);
      my.set((e.clientY / innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const layer1X = useTransform(smx, (v) => v * -18);
  const layer1Y = useTransform(smy, (v) => v * -12);
  const layer2X = useTransform(smx, (v) => v * 14);
  const layer2Y = useTransform(smy, (v) => v * 10);

  return (
    <section ref={sectionRef} className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      {/* Cinematic backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,#131318_0%,#08080a_65%)]" />

        {/* light streaks */}
        <motion.div style={{ x: layer1X, y: layer1Y }} className="absolute -left-1/4 top-[8%] h-[1px] w-[70%] origin-left rotate-[-8deg] bg-gradient-to-r from-transparent via-phosphor/70 to-transparent blur-[1px]" />
        <motion.div style={{ x: layer1X, y: layer1Y }} className="absolute -left-1/4 top-[18%] h-[1px] w-[50%] origin-left rotate-[-8deg] bg-gradient-to-r from-transparent via-violet/50 to-transparent blur-[1px]" />
        <motion.div style={{ x: layer2X, y: layer2Y }} className="absolute right-[-10%] top-[55%] h-[1px] w-[45%] origin-right rotate-[6deg] bg-gradient-to-r from-transparent via-phosphor/40 to-transparent blur-[1px]" />

        {/* floating abstract forms */}
        <motion.div
          style={{ x: layer1X, y: layer1Y }}
          className="absolute left-[8%] top-[22%] h-64 w-64 rounded-full bg-phosphor/10 blur-[80px] animate-float"
        />
        <motion.div
          style={{ x: layer2X, y: layer2Y }}
          className="absolute right-[10%] top-[38%] h-72 w-72 rounded-full bg-violet/10 blur-[90px] animate-float"
          aria-hidden
        />

        {/* timeline / frame strip motif */}
        <div className="absolute inset-x-0 bottom-[18%] flex justify-center opacity-40 sm:bottom-[14%]">
          <div className="flex gap-[6px]">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className="h-3 w-[3px] rounded-full bg-paper/25"
                style={{ opacity: i % 4 === 0 ? 0.9 : 0.25 }}
              />
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(0,0,0,0.5),transparent)]" />
      </div>

      <motion.div style={{ opacity, y }} className="container-page relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow mb-6"
        >
          Tools for the Next Frame
        </motion.p>

        <h1 className="font-display text-display-2xl font-medium uppercase text-paper">
          {lines.map((line, i) => (
            <HeroLine key={line} text={line} delay={0.25 + i * 0.1} />
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg"
        >
          Professional video effects, motion graphics, transitions and creative assets built for editors who refuse
          to settle for ordinary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-11 flex flex-wrap items-center gap-4"
        >
          <MagneticButton>
            <Link to="/products" className="btn-primary group">
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link to="/bundles" className="btn-secondary">
              View Bundles
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-paper-dim">Scroll</span>
          <div className="h-10 w-px overflow-hidden bg-ink-border">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-full bg-phosphor"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
