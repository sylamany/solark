import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Control the open state with open and onOpenChange, e.g. to close after saving a form." },
    { slug: "placement", title: "Placement", description: "Set positioning.placement to open the popover on another side." },
    { slug: "with-close", title: "With close button", description: "PopoverClose closes the popover. dismissable allows only Escape, so outside clicks are ignored." },
  ],
  apiNotes: [
    "Popover wraps Ark UI's Popover. Each part accepts every prop of the matching Ark UI part, and PopoverContent renders its own Portal and Positioner.",
  ],
  api: [
    {
      name: "Popover",
      description: "The root. Holds the open state and positioning (Ark UI Popover.Root).",
      props: [
        { name: "open", type: "boolean", description: "The controlled open state." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "The initial open state when uncontrolled." },
        { name: "onOpenChange", type: "(details: { open: boolean }) => void", description: "Called when the popover opens or closes." },
        { name: "positioning", type: "PositioningOptions", description: 'Where the content is placed, e.g. { placement: "top", gutter: 8 }.' },
        { name: "modal", type: 'boolean | "trap-focus"', default: "false", description: "Trap focus and block interaction outside while open." },
        { name: "dismissable", type: "boolean | ((details: { reason, target, event }) => boolean)", default: "true", description: 'Whether Escape, an outside press or focus can close it. Return false from the function to keep it open, e.g. allow only reason "escape-key".' },
        { name: "autoFocus", type: "boolean", default: "true", description: "Move focus into the content when it opens." },
        { name: "initialFocusEl", type: "() => HTMLElement | null", description: "The element to focus when it opens." },
        { name: "lazyMount", type: "boolean", default: "false", description: "Mount the content only when first opened." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Unmount the content when closed." },
      ],
    },
    {
      name: "PopoverTrigger",
      description: "The button that toggles the popover.",
      props: [
        { name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element, such as a Button, with the trigger's props." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement of the content." },
      ],
    },
    {
      name: "PopoverContent",
      description: "The floating panel. Rendered in a Portal inside a Positioner; 18rem wide by default.",
      props: [{ name: "class", type: "string", description: "Extra classes, e.g. w-80 or w-auto." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement, used for the slide-in animation." },
      ],
    },
    {
      name: "PopoverAnchor",
      description: "Positions the content relative to this element instead of the trigger.",
    },
    {
      name: "PopoverClose",
      description: "A button that closes the popover. Unstyled; use asChild to render a Button.",
      props: [
        { name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element with the close button's props." },
      ],
    },
  ],
} satisfies ComponentContent
