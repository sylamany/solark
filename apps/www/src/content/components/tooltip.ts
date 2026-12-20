import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "placement",
      title: "Placement",
      description: "Pass positioning={{ placement }} to open the tooltip on another side. It flips automatically when there is no room.",
    },
    {
      slug: "icon-button",
      title: "Icon buttons",
      description: "Label icon-only buttons with a tooltip. Keep an aria-label on the button for screen readers.",
    },
    {
      slug: "delay",
      title: "Delay",
      description: "This Tooltip opens instantly by default. Set openDelay and closeDelay (in ms) to slow it down.",
    },
  ],
  apiNotes: [
    "Each part wraps the matching Ark UI Tooltip part and accepts all of its props. TooltipContent renders the positioner, arrow and a portal for you.",
  ],
  api: [
    {
      name: "Tooltip",
      description: "The root. Holds the open state and positioning.",
      props: [
        { name: "openDelay", type: "number", default: "0", description: "Delay before opening, in ms. Ark's own default is 400; this component sets 0." },
        { name: "closeDelay", type: "number", default: "0", description: "Delay before closing, in ms. Ark's own default is 150; this component sets 0." },
        {
          name: "positioning",
          type: "PositioningOptions",
          description: 'Placement and offsets, e.g. { placement: "right", gutter: 8 }.',
        },
        { name: "open", type: "boolean", description: "The controlled open state." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "The initial open state when uncontrolled." },
        {
          name: "onOpenChange",
          type: "(details: { open: boolean }) => void",
          description: "Called when the tooltip opens or closes.",
        },
        { name: "disabled", type: "boolean", default: "false", description: "Prevents the tooltip from opening." },
        { name: "interactive", type: "boolean", default: "false", description: "Keeps it open while the pointer is over the content." },
        { name: "closeOnClick", type: "boolean", default: "true", description: "Close when the trigger is clicked." },
        { name: "closeOnEscape", type: "boolean", default: "true", description: "Close when Escape is pressed." },
      ],
    },
    {
      name: "TooltipTrigger",
      description: "The element that opens the tooltip on hover and focus. Use asChild to render your own Button.",
      props: [
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element with the trigger's props (Ark UI's asChild).",
        },
      ],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "TooltipContent",
      description: "The bubble with an arrow, rendered in a portal.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: 'The current placement, e.g. "top" or "bottom-start"' },
        { name: "data-side", value: '"top" | "right" | "bottom" | "left"' },
      ],
    },
  ],
} satisfies ComponentContent
