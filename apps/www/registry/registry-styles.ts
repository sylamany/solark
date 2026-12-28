import type { RegistryItem } from "../../../packages/cli/src/registry/schema"

const COLOR_TOKENS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "border",
  "input",
  "ring",
]

/** The base style: what `init` installs before any component. */
export const styles: RegistryItem[] = [
  {
    name: "index",
    type: "registry:style",
    description: "Base style: dependencies, theme tokens, animations and base layer.",
    dependencies: [
      "@ark-ui/solid@^6.0.0-next.1",
      "class-variance-authority",
      "@lucide/solid",
      "tw-animate-css",
    ],
    registryDependencies: ["utils"],
    files: [],
    cssVars: {
      theme: {
        ...Object.fromEntries(COLOR_TOKENS.map((t) => [`color-${t}`, `var(--${t})`])),
        "radius-sm": "calc(var(--radius) - 4px)",
        "radius-md": "calc(var(--radius) - 2px)",
        "radius-lg": "var(--radius)",
        "radius-xl": "calc(var(--radius) + 4px)",
        "animate-accordion-down": "solark-accordion-down 0.2s ease-out",
        "animate-accordion-up": "solark-accordion-up 0.2s ease-out",
      },
      light: { radius: "0.625rem" },
    },
    css: `/* Ark UI exposes the measured content height as --height. */
@keyframes solark-accordion-down {
  from { height: 0; }
  to { height: var(--height); }
}

@keyframes solark-accordion-up {
  from { height: var(--height); }
  to { height: 0; }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}`,
  },
]
