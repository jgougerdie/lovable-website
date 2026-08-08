import { cn } from "@/lib/utils";

export function AbstractFrame({ graded = false, className }: { graded?: boolean; className?: string }) {
  const uid = graded ? "g" : "r";

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            {graded ? (
              <>
                <stop offset="0%" stopColor="#120a24" />
                <stop offset="38%" stopColor="#331535" />
                <stop offset="68%" stopColor="#6e2f30" />
                <stop offset="88%" stopColor="#b0592c" />
                <stop offset="100%" stopColor="#ffb066" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#2a2c31" />
                <stop offset="45%" stopColor="#3c3e44" />
                <stop offset="75%" stopColor="#4c4e54" />
                <stop offset="100%" stopColor="#5c5d62" />
              </>
            )}
          </linearGradient>

          <radialGradient id={`sun-glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={graded ? "#ffdca8" : "#cfcfd2"} stopOpacity={graded ? 0.95 : 0.55} />
            <stop offset="45%" stopColor={graded ? "#ff9c4c" : "#c4c4c8"} stopOpacity={graded ? 0.4 : 0.22} />
            <stop offset="100%" stopColor={graded ? "#ff7a3c" : "#c4c4c8"} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`sun-core-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={graded ? "#fff4de" : "#e6e6e8"} />
            <stop offset="100%" stopColor={graded ? "#ffb573" : "#c9c9cc"} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`ray-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffcf8f" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffcf8f" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`ridge-far-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={graded ? "#3a2140" : "#3a3c41"} />
            <stop offset="100%" stopColor={graded ? "#552a3a" : "#46484d"} />
          </linearGradient>

          <radialGradient id={`vignette-r-${uid}`} cx="50%" cy="46%" r="72%">
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity={graded ? 0.62 : 0.4} />
          </radialGradient>

          <filter id={`grain-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
          </filter>

          <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        {/* sky */}
        <rect width="800" height="500" fill={`url(#sky-${uid})`} />

        {/* raw: cold sensor-noise stars to read as flat, ungraded log footage */}
        {!graded && (
          <g fill="#e4e4e8" opacity="0.35">
            <circle cx="70" cy="70" r="1.2" />
            <circle cx="140" cy="110" r="1" />
            <circle cx="230" cy="60" r="1.4" />
            <circle cx="330" cy="95" r="1" />
            <circle cx="90" cy="160" r="1" />
            <circle cx="410" cy="55" r="1.2" />
            <circle cx="180" cy="40" r="1" />
            <circle cx="480" cy="90" r="1" />
            <circle cx="30" cy="120" r="1.3" />
          </g>
        )}

        {/* graded: soft godrays fanning from the sun */}
        {graded && (
          <g opacity="0.7">
            {[-26, -13, 0, 13, 26].map((deg) => (
              <rect
                key={deg}
                x="560"
                y="188"
                width="420"
                height="30"
                fill={`url(#ray-${uid})`}
                transform={`rotate(${deg} 560 190)`}
              />
            ))}
          </g>
        )}

        {/* sun */}
        <circle cx="560" cy="190" r="150" fill={`url(#sun-glow-${uid})`} />
        {graded && (
          <>
            <circle cx="560" cy="190" r="78" fill="none" stroke="#ffb673" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="560" cy="190" r="98" fill="none" stroke="#ffb673" strokeOpacity="0.12" strokeWidth="1" />
          </>
        )}
        <circle cx="560" cy="190" r={graded ? 44 : 38} fill={`url(#sun-core-${uid})`} opacity={graded ? 1 : 0.65} />

        {/* far ridge — atmospheric, softened */}
        <path
          d="M0 292 L90 254 L150 270 L230 232 L310 252 L400 218 L480 248 L560 222 L650 258 L730 236 L800 266 L800 500 L0 500 Z"
          fill={`url(#ridge-far-${uid})`}
          opacity={graded ? 0.55 : 0.62}
        />

        {/* mid ridge with faint drifting mist */}
        <path
          d="M0 336 L100 298 L190 322 L280 284 L360 314 L450 276 L540 308 L630 280 L720 318 L800 298 L800 500 L0 500 Z"
          fill={graded ? "#20101f" : "#232427"}
          opacity={graded ? 0.88 : 0.82}
        />
        <ellipse cx="260" cy="330" rx="180" ry="14" fill={graded ? "#ffb673" : "#d6d6d8"} opacity={graded ? 0.07 : 0.05} filter={`url(#glow-${uid})`} />
        <ellipse cx="600" cy="316" rx="150" ry="12" fill={graded ? "#8c7cff" : "#d6d6d8"} opacity={graded ? 0.08 : 0.04} filter={`url(#glow-${uid})`} />

        {/* near ridge — foreground silhouette */}
        <path
          d="M0 396 L120 346 L210 382 L290 336 L380 388 L470 342 L560 392 L650 350 L730 398 L800 368 L800 500 L0 500 Z"
          fill={graded ? "#0a0512" : "#131315"}
        />
        {graded && (
          <path
            d="M0 396 L120 346 L210 382 L290 336 L380 388 L470 342 L560 392 L650 350 L730 398 L800 368"
            fill="none"
            stroke="#4fe2ff"
            strokeWidth="1.6"
            strokeOpacity="0.55"
            filter={`url(#glow-${uid})`}
          />
        )}

        {/* distant birds for scale + storytelling */}
        <g stroke={graded ? "#f4ede4" : "#c7c7ca"} strokeOpacity={graded ? 0.55 : 0.3} strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M300 150 q6 -8 12 0 q6 -8 12 0" />
          <path d="M330 168 q5 -7 10 0 q5 -7 10 0" />
        </g>

        {/* grain */}
        <rect width="800" height="500" filter={`url(#grain-${uid})`} opacity={graded ? 0.05 : 0.07} />

        {/* colour-grade tint pass */}
        {graded && <rect width="800" height="500" fill="#ff8a4c" opacity="0.03" style={{ mixBlendMode: "overlay" }} />}
        {graded && <rect width="800" height="500" fill="#4fe2ff" opacity="0.025" style={{ mixBlendMode: "overlay" }} />}

        {/* vignette */}
        <rect width="800" height="500" fill={`url(#vignette-r-${uid})`} />
      </svg>

      {/* soft bloom around the sun, composited above the raster for a filmic glow */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-[54%] top-[24%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[46px] animate-float",
          graded ? "bg-[#ff9c4c]/25" : "bg-white/5",
        )}
      />

      {/* low, slow-drifting atmospheric haze across the valley */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-[10%] top-[62%] h-10 w-2/3 rounded-full blur-2xl animate-drift",
          graded ? "bg-[#8c7cff]/15" : "bg-white/[0.04]",
        )}
      />

      {/* graded-only: a single premium light sweep, hinting at "polish" */}
      {graded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-10 -left-1/3 w-1/3 animate-sweep-pass bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        />
      )}
    </div>
  );
}
