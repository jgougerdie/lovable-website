import { cn } from "@/lib/utils";

export function AbstractFrame({ graded = false, className }: { graded?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={graded ? "sky-after" : "sky-before"} x1="0" y1="0" x2="0" y2="1">
          {graded ? (
            <>
              <stop offset="0%" stopColor="#1a1230" />
              <stop offset="55%" stopColor="#3a1f3f" />
              <stop offset="100%" stopColor="#7a3b2e" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#3a3a3d" />
              <stop offset="55%" stopColor="#4a4a4d" />
              <stop offset="100%" stopColor="#5c5c5f" />
            </>
          )}
        </linearGradient>
        <radialGradient id={graded ? "sun-after" : "sun-before"} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={graded ? "#ffd9a0" : "#c9c9c9"} stopOpacity={graded ? 1 : 0.8} />
          <stop offset="100%" stopColor={graded ? "#ff8a4c" : "#c9c9c9"} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="500" fill={`url(#${graded ? "sky-after" : "sky-before"})`} />
      <circle cx="560" cy="180" r="140" fill={`url(#${graded ? "sun-after" : "sun-before"})`} />
      <circle cx="560" cy="180" r={graded ? 46 : 40} fill={graded ? "#ffedd0" : "#d8d8d8"} opacity={graded ? 0.95 : 0.6} />

      <path
        d="M0 320 L110 250 L200 300 L300 220 L410 290 L520 240 L620 300 L720 260 L800 310 L800 500 L0 500 Z"
        fill={graded ? "#140a1c" : "#242426"}
        opacity={graded ? 0.92 : 0.85}
      />
      <path
        d="M0 380 L140 330 L260 370 L380 320 L500 380 L640 340 L800 390 L800 500 L0 500 Z"
        fill={graded ? "#0c0714" : "#18181a"}
      />

      {graded && (
        <>
          <rect width="800" height="500" fill="url(#grain-tint)" opacity="0.5" />
          <linearGradient id="grain-tint" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8a4c" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4fe2ff" stopOpacity="0.06" />
          </linearGradient>
        </>
      )}

      <rect width="800" height="500" fill="black" opacity={graded ? 0.06 : 0.18} />
    </svg>
  );
}
