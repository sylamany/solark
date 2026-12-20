import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "multiple", title: "Multiple", description: "Set multiple to let several items stay open at once." },
    {
      slug: "controlled",
      title: "Controlled",
      description: "Pass value and onValueChange to drive the open items from your own signal.",
    },
    { slug: "disabled", title: "Disabled item", description: "Set disabled on an AccordionItem to stop it from opening." },
  ],
  apiNotes: [
    "Accordion wraps Ark UI's Accordion. Each part accepts every prop of its Ark UI counterpart, including asChild.",
    "The value is always an array of item values, even when multiple is false.",
  ],
  api: [
    {
      name: "Accordion",
      description: "The root. Holds the open state of its items.",
      props: [
        { name: "value", type: "string[]", description: "The open items (controlled)." },
        { name: "defaultValue", type: "string[]", description: "The items open on first render (uncontrolled)." },
        {
          name: "onValueChange",
          type: "(details: { value: string[] }) => void",
          description: "Called when items open or close.",
        },
        { name: "multiple", type: "boolean", default: "false", description: "Allow more than one item open at a time." },
        {
          name: "collapsible",
          type: "boolean",
          default: "false",
          description: "Allow the open item to be closed again when multiple is false.",
        },
        { name: "disabled", type: "boolean", default: "false", description: "Disable every item." },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"vertical"',
          description: "The direction of arrow-key navigation.",
        },
        {
          name: "onFocusChange",
          type: "(details: { value: string | null }) => void",
          description: "Called when the focused trigger changes.",
        },
        { name: "lazyMount", type: "boolean", default: "false", description: "Mount item content only when it is first opened." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Unmount item content when it closes." },
      ],
      dataAttributes: [{ name: "data-orientation", value: '"horizontal" | "vertical"' }],
    },
    {
      name: "AccordionItem",
      description: "One section, with a bottom border between items.",
      props: [
        { name: "value", type: "string", required: true, description: "A unique id for the item." },
        { name: "disabled", type: "boolean", default: "false", description: "Stop this item from opening or closing." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-focus", value: "Present when its trigger has focus" },
      ],
    },
    {
      name: "AccordionTrigger",
      description: "The button that toggles the item, wrapped in an h3, with a chevron that rotates when open.",
      props: [{ name: "class", type: "string", description: "Extra classes for the button." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
    {
      name: "AccordionContent",
      description: "The collapsible panel. Animates its height when it opens and closes.",
      props: [{ name: "class", type: "string", description: "Extra classes for the inner wrapper that holds the padding." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
  ],
} satisfies ComponentContent
