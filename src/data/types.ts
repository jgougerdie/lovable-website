export type CategorySlug =
  | "video-effects"
  | "motion-graphics"
  | "transitions"
  | "presets"
  | "overlays"
  | "luts"
  | "title-packs"
  | "bundles";

export type AccentColor = "phosphor" | "violet";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  type: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  compatibility: string[];
  formats: string[];
  version: string;
  requirements: string;
  itemCount: string;
  whatsIncluded: string[];
  tags: string[];
  accent: AccentColor;
  pattern: "streaks" | "grain" | "glitch" | "waveform" | "grid" | "particles" | "sweep" | "burn";
  featured?: boolean;
  isNew?: boolean;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  count: number;
  pattern: Product["pattern"];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface EffectPreview {
  name: string;
  description: string;
  pattern: Product["pattern"];
  accent: AccentColor;
}
