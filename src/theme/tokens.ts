/**
 * Design tokens: the single source of the visual identity.
 *
 * "Playful Illustrated" style: warm sunshine cream canvas, bright cheerful accents,
 * bubbly rounded corners, and bouncy spring motion.
 * - COLOR_PRESETS: tangerine (default) | berry | meadow
 * - Fonts: swap the import in src/theme/fonts.ts (playful | friendly)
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
  highlight: string;
  surface: string;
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
      background: "oklch(0.992 0.01 88)",
      foreground: "oklch(0.22 0.03 265)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.22 0.03 265)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.22 0.03 265)",
      primary: "oklch(0.51 0.21 32)",
      "primary-foreground": "oklch(0.995 0 0)",
      secondary: "oklch(0.95 0.04 90)",
      "secondary-foreground": "oklch(0.26 0.04 265)",
      muted: "oklch(0.96 0.018 88)",
      "muted-foreground": "oklch(0.45 0.03 265)",
      accent: "oklch(0.93 0.06 85)",
      "accent-foreground": "oklch(0.26 0.04 32)",
      destructive: "oklch(0.52 0.21 24)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.47 0.15 155)",
      border: "oklch(0.90 0.025 85)",
      input: "oklch(0.86 0.03 85)",
      ring: "oklch(0.51 0.21 32)",
      highlight: "oklch(0.55 0.17 55)",
      surface: "oklch(0.965 0.024 88)",
      whatsapp: "oklch(0.45 0.14 152)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.17 0.02 265)",
      foreground: "oklch(0.96 0.01 88)",
      card: "oklch(0.21 0.024 265)",
      "card-foreground": "oklch(0.96 0.01 88)",
      popover: "oklch(0.21 0.024 265)",
      "popover-foreground": "oklch(0.96 0.01 88)",
      primary: "oklch(0.70 0.19 36)",
      "primary-foreground": "oklch(0.16 0.025 265)",
      secondary: "oklch(0.27 0.03 265)",
      "secondary-foreground": "oklch(0.96 0.01 88)",
      muted: "oklch(0.24 0.022 265)",
      "muted-foreground": "oklch(0.76 0.02 88)",
      accent: "oklch(0.29 0.045 36)",
      "accent-foreground": "oklch(0.96 0.01 88)",
      destructive: "oklch(0.68 0.19 22)",
      "destructive-foreground": "oklch(0.16 0.02 265)",
      success: "oklch(0.72 0.15 155)",
      border: "oklch(1 0 0 / 0.13)",
      input: "oklch(1 0 0 / 0.18)",
      ring: "oklch(0.70 0.19 36)",
      highlight: "oklch(0.78 0.15 72)",
      surface: "oklch(0.20 0.024 265)",
      whatsapp: "oklch(0.45 0.14 152)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "1rem",
  shadow: {
    light: {
      sm: "0 2px 0 0 rgb(30 35 65 / 0.06), 0 1px 3px 0 rgb(30 35 65 / 0.05)",
      md: "0 6px 0 -2px rgb(30 35 65 / 0.06), 0 10px 24px -6px rgb(30 35 65 / 0.1)",
      lg: "0 10px 0 -3px rgb(30 35 65 / 0.08), 0 20px 40px -10px rgb(30 35 65 / 0.14)",
    },
    dark: {
      sm: "0 2px 6px 0 rgb(0 0 0 / 0.35)",
      md: "0 10px 26px -4px rgb(0 0 0 / 0.5)",
      lg: "0 22px 46px -8px rgb(0 0 0 / 0.65)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "4.75rem",
    sectionSm: "3rem",
    container: "76rem",
    gutter: "1.25rem",
    header: "4.5rem",
  },
  og: {
    from: "#d94826",
    to: "#f59e0b",
    text: "#fffdf7",
  },
  motion: {
    durationFast: "200ms",
    durationBase: "360ms",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
};

export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  tangerine: {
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
  berry: {
    light: {
      primary: "oklch(0.47 0.21 318)",
      "primary-foreground": "oklch(0.995 0 0)",
      accent: "oklch(0.93 0.05 318)",
      "accent-foreground": "oklch(0.24 0.08 318)",
      ring: "oklch(0.47 0.21 318)",
      highlight: "oklch(0.50 0.18 200)",
      surface: "oklch(0.968 0.022 315)",
    },
    dark: {
      primary: "oklch(0.73 0.18 318)",
      "primary-foreground": "oklch(0.16 0.03 318)",
      accent: "oklch(0.28 0.05 318)",
      "accent-foreground": "oklch(0.96 0.01 88)",
      ring: "oklch(0.73 0.18 318)",
      highlight: "oklch(0.76 0.14 195)",
      surface: "oklch(0.20 0.03 315)",
    },
    og: {
      from: "#7e22ce",
      to: "#ec4899",
      text: "#fff8fc",
    },
  },
  meadow: {
    light: {
      primary: "oklch(0.44 0.15 162)",
      "primary-foreground": "oklch(0.995 0 0)",
      accent: "oklch(0.93 0.055 150)",
      "accent-foreground": "oklch(0.22 0.06 162)",
      ring: "oklch(0.44 0.15 162)",
      highlight: "oklch(0.54 0.16 70)",
      surface: "oklch(0.965 0.022 155)",
    },
    dark: {
      primary: "oklch(0.72 0.14 162)",
      "primary-foreground": "oklch(0.15 0.03 162)",
      accent: "oklch(0.27 0.045 162)",
      "accent-foreground": "oklch(0.96 0.01 88)",
      ring: "oklch(0.72 0.14 162)",
      highlight: "oklch(0.78 0.14 75)",
      surface: "oklch(0.195 0.025 162)",
    },
    og: {
      from: "#047857",
      to: "#10b981",
      text: "#f7fffb",
    },
  },
};

function cssBlock(selector: string, vars: Record<string, string>): string {
  const entries = Object.entries(vars)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n");
  return `${selector} {\n${entries}\n}`;
}

export function tokensToCss(presetName: ColorPresetName = "tangerine"): string {
  const preset = COLOR_PRESETS[presetName] ?? COLOR_PRESETS.tangerine;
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

export function ogColors(presetName: ColorPresetName = "tangerine"): Tokens["og"] {
  return (COLOR_PRESETS[presetName] ?? COLOR_PRESETS.tangerine).og;
}
