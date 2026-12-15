/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss(preset) turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-container...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Minimal Luxury" style: warm alabaster canvas, muted palette, generous whitespace.
 * - `tokens.colors` holds the neutral luxury base (warm ivory, charcoal ink, soft borders).
 * - COLOR_PRESETS hold the accent colour set. Pick one in site.json `theme.colorPreset`
 *   (champagne | emerald | obsidian).
 * - Fonts: swap the import in src/theme/fonts.ts (editorial | modern).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, stars, small accents. */
  highlight: string;
  /** Subtle tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.992 0.004 80)",
      foreground: "oklch(0.18 0.015 60)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.18 0.015 60)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.18 0.015 60)",
      primary: "oklch(0.42 0.095 70)",
      "primary-foreground": "oklch(0.99 0.004 80)",
      secondary: "oklch(0.955 0.01 75)",
      "secondary-foreground": "oklch(0.24 0.02 60)",
      muted: "oklch(0.96 0.008 75)",
      "muted-foreground": "oklch(0.45 0.018 60)",
      accent: "oklch(0.94 0.018 75)",
      "accent-foreground": "oklch(0.24 0.02 60)",
      destructive: "oklch(0.52 0.19 25)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.46 0.12 155)",
      border: "oklch(0.90 0.01 75)",
      input: "oklch(0.87 0.012 75)",
      ring: "oklch(0.48 0.095 70)",
      highlight: "oklch(0.46 0.1 70)",
      surface: "oklch(0.968 0.008 78)",
      whatsapp: "oklch(0.45 0.13 152)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.15 0.01 60)",
      foreground: "oklch(0.95 0.006 75)",
      card: "oklch(0.19 0.012 60)",
      "card-foreground": "oklch(0.95 0.006 75)",
      popover: "oklch(0.19 0.012 60)",
      "popover-foreground": "oklch(0.95 0.006 75)",
      primary: "oklch(0.76 0.09 75)",
      "primary-foreground": "oklch(0.16 0.015 60)",
      secondary: "oklch(0.24 0.014 60)",
      "secondary-foreground": "oklch(0.95 0.006 75)",
      muted: "oklch(0.22 0.012 60)",
      "muted-foreground": "oklch(0.74 0.014 75)",
      accent: "oklch(0.26 0.02 65)",
      "accent-foreground": "oklch(0.95 0.006 75)",
      destructive: "oklch(0.68 0.18 22)",
      "destructive-foreground": "oklch(0.16 0.015 60)",
      success: "oklch(0.72 0.14 155)",
      border: "oklch(1 0 0 / 0.11)",
      input: "oklch(1 0 0 / 0.16)",
      ring: "oklch(0.76 0.09 75)",
      highlight: "oklch(0.78 0.09 75)",
      surface: "oklch(0.175 0.012 60)",
      whatsapp: "oklch(0.45 0.13 152)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.375rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 rgb(28 24 18 / 0.04)",
      md: "0 6px 20px -4px rgb(28 24 18 / 0.06), 0 2px 6px -2px rgb(28 24 18 / 0.04)",
      lg: "0 18px 40px -8px rgb(28 24 18 / 0.1), 0 6px 14px -4px rgb(28 24 18 / 0.05)",
    },
    dark: {
      sm: "0 1px 2px 0 rgb(0 0 0 / 0.3)",
      md: "0 8px 24px -4px rgb(0 0 0 / 0.45)",
      lg: "0 20px 44px -8px rgb(0 0 0 / 0.6)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "5.25rem",
    sectionSm: "3.25rem",
    container: "76rem",
    gutter: "1.25rem",
    header: "4.5rem",
  },
  og: {
    from: "#2d2418",
    to: "#6e5534",
    text: "#faf7f2",
  },
  motion: {
    durationFast: "180ms",
    durationBase: "320ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  champagne: {
    light: {
      primary: tokens.colors.light.primary,
      "primary-foreground": tokens.colors.light["primary-foreground"],
      accent: tokens.colors.light.accent,
      "accent-foreground": tokens.colors.light["accent-foreground"],
      ring: tokens.colors.light.ring,
      highlight: tokens.colors.light.highlight,
      surface: tokens.colors.light.surface,
    },
    dark: {
      primary: tokens.colors.dark.primary,
      "primary-foreground": tokens.colors.dark["primary-foreground"],
      accent: tokens.colors.dark.accent,
      "accent-foreground": tokens.colors.dark["accent-foreground"],
      ring: tokens.colors.dark.ring,
      highlight: tokens.colors.dark.highlight,
      surface: tokens.colors.dark.surface,
    },
    og: tokens.og,
  },
  emerald: {
    light: {
      primary: "oklch(0.36 0.085 160)",
      "primary-foreground": "oklch(0.99 0.004 80)",
      accent: "oklch(0.94 0.02 155)",
      "accent-foreground": "oklch(0.22 0.04 160)",
      ring: "oklch(0.42 0.085 160)",
      highlight: "oklch(0.40 0.09 160)",
      surface: "oklch(0.968 0.008 155)",
    },
    dark: {
      primary: "oklch(0.72 0.1 160)",
      "primary-foreground": "oklch(0.16 0.02 160)",
      accent: "oklch(0.25 0.03 160)",
      "accent-foreground": "oklch(0.95 0.006 75)",
      ring: "oklch(0.72 0.1 160)",
      highlight: "oklch(0.76 0.1 160)",
      surface: "oklch(0.175 0.015 160)",
    },
    og: {
      from: "#122921",
      to: "#275948",
      text: "#f7faf8",
    },
  },
  obsidian: {
    light: {
      primary: "oklch(0.22 0.01 60)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.94 0.006 70)",
      "accent-foreground": "oklch(0.2 0.01 60)",
      ring: "oklch(0.32 0.01 60)",
      highlight: "oklch(0.35 0.02 60)",
      surface: "oklch(0.965 0.004 70)",
    },
    dark: {
      primary: "oklch(0.92 0.005 70)",
      "primary-foreground": "oklch(0.16 0.01 60)",
      accent: "oklch(0.25 0.01 60)",
      "accent-foreground": "oklch(0.95 0.005 70)",
      ring: "oklch(0.85 0.005 70)",
      highlight: "oklch(0.84 0.01 70)",
      surface: "oklch(0.18 0.008 60)",
    },
    og: {
      from: "#171615",
      to: "#3b3834",
      text: "#faf9f7",
    },
  },
};

function cssBlock(selector: string, vars: Record<string, string>): string {
  const entries = Object.entries(vars)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n");
  return `${selector} {\n${entries}\n}`;
}

export function tokensToCss(presetName: ColorPresetName = "champagne"): string {
  const preset = COLOR_PRESETS[presetName] ?? COLOR_PRESETS.champagne;
  const light: Record<string, string> = {
    ...tokens.colors.light,
    ...preset.light,
    radius: tokens.radius,
    "wt-shadow-sm": tokens.shadow.light.sm,
    "wt-shadow-md": tokens.shadow.light.md,
    "wt-shadow-lg": tokens.shadow.light.lg,
    "wt-spacing": tokens.spacing.unit,
    "wt-section": tokens.spacing.section,
    "wt-section-sm": tokens.spacing.sectionSm,
    "wt-container": tokens.spacing.container,
    "wt-gutter": tokens.spacing.gutter,
    "wt-header": tokens.spacing.header,
    "wt-duration-fast": tokens.motion.durationFast,
    "wt-duration-base": tokens.motion.durationBase,
    "wt-easing": tokens.motion.easing,
  };
  const dark: Record<string, string> = {
    ...tokens.colors.dark,
    ...preset.dark,
    "wt-shadow-sm": tokens.shadow.dark.sm,
    "wt-shadow-md": tokens.shadow.dark.md,
    "wt-shadow-lg": tokens.shadow.dark.lg,
  };
  return `${cssBlock(":root", light)}\n${cssBlock(".dark", dark)}`;
}

export function ogColors(presetName: ColorPresetName = "champagne"): Tokens["og"] {
  return (COLOR_PRESETS[presetName] ?? COLOR_PRESETS.champagne).og;
}
