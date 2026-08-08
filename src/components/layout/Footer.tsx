import { Link } from "react-router-dom";
import { Instagram, Youtube, Twitter, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const columns = [
  {
    title: "Products",
    links: [
      { label: "Video Effects", to: "/products/video-effects" },
      { label: "Motion Graphics", to: "/products/motion-graphics" },
      { label: "Transitions", to: "/products/transitions" },
      { label: "Presets", to: "/products/presets" },
      { label: "Bundles", to: "/bundles" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Tutorials", to: "/resources/tutorials" },
      { label: "Inspiration", to: "/resources/inspiration" },
      { label: "Guides", to: "/resources/guides" },
      { label: "Updates", to: "/resources/updates" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Licensing", to: "/licensing" },
      { label: "Terms", to: "/terms" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "YouTube", href: "https://youtube.com", icon: Youtube },
  { label: "TikTok", href: "https://tiktok.com", icon: TikTokIcon },
  { label: "X", href: "https://x.com", icon: Twitter },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82c-.9-.63-1.5-1.65-1.6-2.82h-3.03v13.44c0 1.4-1.14 2.53-2.53 2.53a2.53 2.53 0 0 1-.02-5.06c.24 0 .48.03.7.1v-3.1a5.6 5.6 0 0 0-.68-.04A5.63 5.63 0 0 0 3.8 16.5a5.63 5.63 0 0 0 5.63 5.63 5.63 5.63 0 0 0 5.63-5.63V9.28a8.2 8.2 0 0 0 4.66 1.45V7.7a5 5 0 0 1-3.12-1.88z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink-950">
      <div className="container-page py-20 sm:py-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-baseline font-display text-2xl font-semibold tracking-tight text-paper"
            >
              PHOS<span className="text-phosphor">PHOR</span>
            </Link>
            <p className="mt-5 max-w-[260px] text-sm leading-relaxed text-paper-dim">
              Tools for editors, filmmakers and motion designers who think in motion.
            </p>
            <div className="mt-8 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-ink-border text-paper-muted transition-colors duration-300 ease-cinematic hover:border-phosphor/60 hover:text-ink-950 focus-visible:text-ink-950"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-phosphor transition-transform duration-300 ease-cinematic group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />
                  <s.icon className="relative h-4 w-4 transition-transform duration-300 ease-cinematic group-hover:-translate-y-0.5 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col, i) => (
            <div key={col.title} className="col-span-1 sm:col-span-1 lg:col-span-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                <span className="text-phosphor/50">0{i + 1}</span>
                {col.title}
              </h3>
              <ul className="mt-6 flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="link-underline text-sm text-paper-muted transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-ink-border">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[26vw] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,244,242,0.045)] sm:text-[16vw]"
        >
          PHOSPHOR
        </span>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="container-page relative flex flex-col gap-10 py-20 sm:flex-row sm:items-end sm:justify-between sm:py-28"
        >
          <h2 className="group max-w-3xl font-display text-display-md font-medium leading-[0.95] text-paper sm:text-display-lg lg:text-display-xl">
            <span className="block">MAKE SOMETHING</span>
            <span
              className="block text-transparent transition-colors duration-500 ease-cinematic [-webkit-text-stroke:1.5px_#F4F4F2] group-hover:text-phosphor group-hover:[-webkit-text-stroke-color:#4FE2FF] group-hover:[text-shadow:0_0_60px_rgba(79,226,255,0.45)]"
            >
              WORTH WATCHING.
            </span>
          </h2>

          <Link
            to="/products"
            className="group/link flex shrink-0 items-center gap-3 self-start text-xs font-medium uppercase tracking-[0.16em] text-paper-muted transition-colors duration-300 hover:text-phosphor sm:self-end sm:pb-3"
          >
            Explore the shelf
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-border-strong transition-all duration-300 ease-cinematic group-hover/link:border-phosphor/60 group-hover/link:bg-phosphor/10">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-cinematic group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="border-t border-ink-border">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-paper-dim sm:flex-row">
          <p>© {new Date().getFullYear()} PHOSPHOR. All rights reserved.</p>
          <p className="uppercase tracking-[0.1em] text-paper-dim/80">
            Built for editors who refuse to settle for ordinary.
          </p>
        </div>
      </div>
    </footer>
  );
}
