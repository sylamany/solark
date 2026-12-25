import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Pass open and onOpenChange to close the sheet from code, e.g. after a form submits.",
    },
    {
      slug: "navigation",
      title: "Mobile navigation",
      description: "A left sheet holds a nav menu. Links use SheetClose with asChild so picking one closes the sheet.",
    },
    {
      slug: "bottom",
      title: "Bottom sheet",
      description: 'Use side="bottom" and showCloseButton={false} for an action sheet with its own Cancel button.',
    },
  ],
  apiNotes: [
    "Sheet is Ark UI's Dialog styled to slide in from an edge. Sheet accepts all Dialog.Root props, and the other parts accept the props of their Dialog counterparts.",
    "SheetContent renders the portal, overlay and positioner for you.",
  ],
  api: [
    {
      name: "Sheet",
      description: "The root. Holds the open state.",
      props: [
        { name: "open", type: "boolean", description: "Whether the sheet is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the sheet starts open." },
        {
          name: "onOpenChange",
          type: "(details: { open: boolean }) => void",
          description: "Called when the sheet opens or closes.",
        },
        { name: "modal", type: "boolean", default: "true", description: "Trap focus, block scrolling and hide the page from screen readers while open." },
        { name: "dismissable", type: "boolean | ((details: { reason, target, event }) => boolean)", default: "true", description: 'Whether Escape, an outside press or focus can close it. Return false from the function to keep it open, e.g. allow only reason "escape-key".' },
        { name: "initialFocusEl", type: "() => HTMLElement | null", description: "The element to focus when the sheet opens." },
        { name: "finalFocusEl", type: "() => HTMLElement | null", description: "The element to focus when the sheet closes." },
        { name: "role", type: '"dialog" | "alertdialog"', default: '"dialog"', description: "The ARIA role of the content." },
        { name: "lazyMount", type: "boolean", default: "false", description: "Only render the content once it is first opened." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Remove the content from the DOM when closed." },
      ],
    },
    {
      name: "SheetTrigger",
      description: "The button that opens the sheet. Use asChild to render your own Button.",
      props: [
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element with the trigger's props.",
        },
      ],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "SheetContent",
      description: "The panel. Renders in a portal with an overlay and slides in from the chosen side.",
      props: [
        {
          name: "side",
          type: '"top" | "right" | "bottom" | "left"',
          default: '"right"',
          description: "The edge the sheet slides in from.",
        },
        { name: "showCloseButton", type: "boolean", default: "true", description: "Show the X button in the top-right corner." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge. Override the width here, e.g. w-64." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-side", value: '"top" | "right" | "bottom" | "left"' },
      ],
    },
    {
      name: "SheetClose",
      description: "Closes the sheet when clicked. Use asChild to render a Button or link.",
      props: [
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element with the close trigger's props.",
        },
      ],
    },
    {
      name: "SheetHeader",
      description: "A padded column for the title and description.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SheetFooter",
      description: "A padded column pushed to the bottom of the sheet, for actions.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SheetTitle",
      description: "The sheet's heading, announced when it opens.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SheetDescription",
      description: "Supporting text, linked to the content with aria-describedby.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SheetOverlay",
      description: "The dimmed backdrop. SheetContent already renders one; use this only when composing your own content.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "SheetPortal",
      description: "A Solid Portal. SheetContent already uses one; use this only when composing your own content.",
      props: [{ name: "mount", type: "Node", default: "document.body", description: "Where to mount the children." }],
    },
  ],
} satisfies ComponentContent
