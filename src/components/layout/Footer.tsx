import { Link } from "react-router-dom";
import { Instagram, Youtube, Twitter } from "lucide-react";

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
      <div className="container-page py-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/" className="font-display text-xl font-semibold text-paper">
              PHOS<span className="text-phosphor">PHOR</span>
            </Link>
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-paper-dim">
              Tools for editors, filmmakers and motion designers who think in motion.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-border text-paper-muted transition-colors duration-300 hover:border-phosphor/50 hover:text-phosphor"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3">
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

      <div className="border-t border-ink-border">
        <div className="container-page flex flex-col items-start justify-between gap-8 py-16 sm:py-20">
          <h2 className="font-display text-display-md font-medium leading-[0.95] text-paper sm:text-display-lg">
            MAKE SOMETHING
            <br />
            WORTH WATCHING.
          </h2>
        </div>
      </div>

      <div className="border-t border-ink-border">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-paper-dim sm:flex-row">
          <p>© {new Date().getFullYear()} PHOSPHOR. All rights reserved.</p>
          <p>Built for editors who refuse to settle for ordinary.</p>
        </div>
      </div>
    </footer>
  );
}
