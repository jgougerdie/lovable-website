import type { EffectPreview } from "./types";

export const effectPreviews: EffectPreview[] = [
  { name: "Cinematic Zoom", description: "Punch-in with optical falloff", pattern: "sweep", accent: "phosphor" },
  { name: "RGB Split", description: "Channel-shift distortion", pattern: "glitch", accent: "violet" },
  { name: "Film Burn", description: "Organic heat-warped exposure", pattern: "burn", accent: "phosphor" },
  { name: "VHS Distortion", description: "Tracking error & tape noise", pattern: "glitch", accent: "violet" },
  { name: "Light Sweep", description: "Directional flare pass", pattern: "sweep", accent: "phosphor" },
  { name: "Liquid Transition", description: "Fluid displacement warp", pattern: "waveform", accent: "violet" },
  { name: "Digital Glitch", description: "Signal-loss datamosh", pattern: "glitch", accent: "phosphor" },
  { name: "Chromatic Aberration", description: "Lens-edge color fringing", pattern: "particles", accent: "violet" },
];
