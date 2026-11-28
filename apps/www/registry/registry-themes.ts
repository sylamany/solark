import type { RegistryItem } from "../../../packages/cli/src/registry/schema"

/** Tailwind's gray scales in OKLCH (the shades the themes use). */
const PALETTES = {
  neutral: {
    50: "0.985 0 0", 100: "0.97 0 0", 200: "0.922 0 0", 400: "0.708 0 0",
    500: "0.556 0 0", 800: "0.269 0 0", 900: "0.205 0 0", 950: "0.145 0 0",
  },
  zinc: {
    50: "0.985 0 0", 100: "0.967 0.001 286.375", 200: "0.92 0.004 286.32",
    400: "0.705 0.015 286.067", 500: "0.552 0.016 285.938", 800: "0.274 0.006 286.033",
    900: "0.21 0.006 285.885", 950: "0.141 0.005 285.823",
  },
  slate: {
    50: "0.984 0.003 247.858", 100: "0.968 0.007 247.896", 200: "0.929 0.013 255.508",
    400: "0.704 0.04 256.788", 500: "0.554 0.046 257.417", 800: "0.279 0.041 260.031",
    900: "0.208 0.042 265.755", 950: "0.129 0.042 264.695",
  },
  stone: {
    50: "0.985 0.001 106.423", 100: "0.97 0.001 106.424", 200: "0.923 0.003 48.717",
    400: "0.709 0.01 56.259", 500: "0.553 0.013 58.071", 800: "0.268 0.007 34.298",
    900: "0.216 0.006 56.043", 950: "0.147 0.004 49.25",
  },
  gray: {
    50: "0.985 0.002 247.839", 100: "0.967 0.003 264.542", 200: "0.928 0.006 264.531",
    400: "0.707 0.022 261.325", 500: "0.551 0.027 264.364", 800: "0.278 0.033 256.848",
    900: "0.21 0.034 264.665", 950: "0.13 0.028 261.692",
  },
} as const

type Shade = keyof (typeof PALETTES)["neutral"]

/**
 * Hue and tint strength per base colour for the softened surfaces: off-white (not pure white)
 * in light mode and charcoal (not near-black) in dark mode, each tinted so the five base
 * colours are told apart in light mode too. Text contrast stays well above WCAG AA
 * (body text about 15:1, muted text 5.5:1 or more).
 */
const TINT: Record<keyof typeof PALETTES, { hue: number; light: number; dark: number }> = {
  neutral: { hue: 0, light: 0, dark: 0 },
  zinc: { hue: 286, light: 0.005, dark: 0.006 },
  slate: { hue: 256, light: 0.014, dark: 0.025 },
  stone: { hue: 70, light: 0.009, dark: 0.007 },
  gray: { hue: 264, light: 0.009, dark: 0.018 },
}

function theme(name: keyof typeof PALETTES): RegistryItem {
  const c = (s: Shade) => `oklch(${PALETTES[name][s]})`
  const { hue, light, dark } = TINT[name]
  /** oklch at lightness `l` with the base colour's tint scaled by `k`. */
  const L = (l: number, k = 1) => `oklch(${l} ${+(light * k).toFixed(4)} ${hue})`
  const D = (l: number, k = 1) => `oklch(${l} ${+(dark * k).toFixed(4)} ${hue})`
  return {
    name: `theme-${name}`,
    type: "registry:theme",
    description: `The ${name} base color for light and dark mode.`,
    cssVars: {
      light: {
        background: L(0.972),
        foreground: L(0.235, 2),
        card: L(0.988, 0.5),
        "card-foreground": L(0.235, 2),
        popover: L(0.988, 0.5),
        "popover-foreground": L(0.235, 2),
        primary: L(0.255, 2),
        "primary-foreground": L(0.975, 0.5),
        secondary: L(0.932, 1.5),
        "secondary-foreground": L(0.255, 2),
        muted: L(0.932, 1.5),
        "muted-foreground": L(0.5, 3),
        accent: L(0.932, 1.5),
        "accent-foreground": L(0.255, 2),
        destructive: "oklch(0.577 0.245 27.325)",
        border: L(0.895, 1.5),
        input: L(0.895, 1.5),
        ring: c(400),
      },
      dark: {
        background: D(0.205),
        foreground: D(0.925, 0.4),
        card: D(0.235),
        "card-foreground": D(0.925, 0.4),
        popover: D(0.235),
        "popover-foreground": D(0.925, 0.4),
        primary: D(0.9, 0.4),
        "primary-foreground": D(0.235),
        secondary: D(0.29),
        "secondary-foreground": D(0.925, 0.4),
        muted: D(0.29),
        "muted-foreground": D(0.71),
        accent: D(0.29),
        "accent-foreground": D(0.925, 0.4),
        destructive: "oklch(0.704 0.191 22.216)",
        border: "oklch(1 0 0 / 10%)",
        input: "oklch(1 0 0 / 15%)",
        ring: c(500),
      },
    },
  }
}

export const themes: RegistryItem[] = (Object.keys(PALETTES) as (keyof typeof PALETTES)[]).map(theme)
