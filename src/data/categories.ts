import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "video-effects",
    name: "Video Effects",
    description: "Glitches, distortions and optical artifacts that give footage a physical, analog edge.",
    count: 86,
    pattern: "glitch",
  },
  {
    slug: "motion-graphics",
    name: "Motion Graphics",
    description: "Kinetic elements, shape systems and animated graphics built for modern edits.",
    count: 64,
    pattern: "grid",
  },
  {
    slug: "transitions",
    name: "Transitions",
    description: "Seamless cuts, whips and liquid motion to keep every scene change alive.",
    count: 512,
    pattern: "sweep",
  },
  {
    slug: "presets",
    name: "Presets",
    description: "One-click color grades built from real film stocks and cinema references.",
    count: 140,
    pattern: "waveform",
  },
  {
    slug: "overlays",
    name: "Overlays",
    description: "Light leaks, dust, lens flares and atmosphere to layer over any shot.",
    count: 210,
    pattern: "particles",
  },
  {
    slug: "luts",
    name: "LUTs",
    description: "Cinema-grade color science for consistent, professional grading.",
    count: 98,
    pattern: "grain",
  },
  {
    slug: "title-packs",
    name: "Title Packs",
    description: "Editorial typography systems, animated titles and lower thirds.",
    count: 72,
    pattern: "grid",
  },
  {
    slug: "bundles",
    name: "Bundles",
    description: "Complete creative libraries bundled at a fraction of the individual price.",
    count: 6,
    pattern: "burn",
  },
];
