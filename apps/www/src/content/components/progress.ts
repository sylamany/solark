import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "with-label", title: "With label", description: "Pair the bar with a visible label and link them with aria-labelledby." },
    { slug: "steps", title: "Custom range", description: "Set min and max to count steps instead of percent." },
    { slug: "colors", title: "Colors", description: "Restyle the track and indicator from the root class through their data-slot attributes." },
  ],
  apiNotes: [
    "Progress wraps Ark UI's Progress and renders the Root, Track and Range for you. It accepts every Ark UI Root prop.",
  ],
  api: [
    {
      name: "Progress",
      description: "A horizontal progress bar.",
      props: [
        { name: "value", type: "number | null", description: "The current value (controlled). null makes it indeterminate." },
        { name: "defaultValue", type: "number | null", default: "50", description: "The initial value when uncontrolled." },
        { name: "min", type: "number", default: "0", description: "The minimum value." },
        { name: "max", type: "number", default: "100", description: "The maximum value." },
        { name: "onValueChange", type: "(details: { value: number | null }) => void", description: "Called when the value changes." },
        { name: "formatOptions", type: "Intl.NumberFormatOptions", default: '{ style: "percent" }', description: "How the value is formatted for screen readers." },
        { name: "locale", type: "string", default: '"en-US"', description: "The locale used to format the value." },
        { name: "class", type: "string", description: "Extra classes on the root, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"loading" | "complete" | "indeterminate"' },
        { name: "data-value", value: "The current value." },
        { name: "data-max", value: "The maximum value." },
        { name: "data-slot", value: '"progress" on the root, "progress-track" and "progress-indicator" inside' },
      ],
    },
  ],
} satisfies ComponentContent
