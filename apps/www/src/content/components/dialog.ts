import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Own the open state with open and onOpenChange, e.g. to close the dialog after an async save." },
    { slug: "alert", title: "Alert dialog", description: 'For destructive confirmations: role="alertdialog", closeOnInteractOutside={false} and no close button, so the user must choose.' },
    { slug: "scrollable", title: "Scrollable content", description: "Cap the height of DialogContent and let the middle scroll while the header and footer stay put." },
  ],
  apiNotes: [
    "Dialog wraps Ark UI's Dialog, so every part accepts all the props of its Ark UI counterpart.",
    "DialogContent includes the portal, the overlay and a close button; DialogTrigger and DialogClose take asChild to render your own Button.",
  ],
  api: [
    {
      name: "Dialog",
      description: "The root (Ark UI Dialog.Root). Holds the open state; renders no element.",
      props: [
        { name: "open", type: "boolean", description: "Whether the dialog is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the dialog starts open." },
        { name: "onOpenChange", type: "(details: { open: boolean }) => void", description: "Called when the dialog opens or closes." },
        { name: "modal", type: "boolean", default: "true", description: "Block interaction with the rest of the page, trap focus and lock scrolling." },
        { name: "role", type: '"dialog" | "alertdialog"', default: '"dialog"', description: 'Use "alertdialog" for confirmations that need a response.' },
        { name: "closeOnEscape", type: "boolean", default: "true", description: "Close when Escape is pressed." },
        { name: "closeOnInteractOutside", type: "boolean", default: "true", description: "Close when clicking outside the content (true for modal dialogs)." },
        { name: "trapFocus", type: "boolean", default: "true", description: "Keep focus inside the dialog while open." },
        { name: "preventScroll", type: "boolean", default: "true", description: "Lock page scrolling while open." },
        { name: "initialFocusEl", type: "() => HTMLElement | null | false", description: "The element to focus when the dialog opens." },
        { name: "finalFocusEl", type: "() => HTMLElement | null", description: "The element to focus when the dialog closes." },
        { name: "lazyMount", type: "boolean", default: "false", description: "Don't render the content until the dialog first opens." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Remove the content from the DOM when the dialog closes." },
      ],
    },
    {
      name: "DialogTrigger",
      description: "Opens the dialog (Ark UI Dialog.Trigger).",
      props: [{ name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element, such as a Button, with the trigger's props." }],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "DialogContent",
      description: "The dialog panel, centered on the page with an overlay behind it, rendered in a portal.",
      props: [
        { name: "showCloseButton", type: "boolean", default: "true", description: "Show the X button in the top-right corner." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge, e.g. a max width." },
      ],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "DialogHeader",
      description: "A div that stacks the title and description.",
    },
    {
      name: "DialogFooter",
      description: "A div for the actions, stacked on small screens and right-aligned in a row from sm up.",
    },
    {
      name: "DialogTitle",
      description: "The dialog heading (Ark UI Dialog.Title), linked via aria-labelledby.",
    },
    {
      name: "DialogDescription",
      description: "Supporting text (Ark UI Dialog.Description), linked via aria-describedby.",
    },
    {
      name: "DialogClose",
      description: "Closes the dialog (Ark UI Dialog.CloseTrigger).",
      props: [{ name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element, such as a Button, with the close trigger's props." }],
    },
    {
      name: "DialogOverlay",
      description: "The dimmed backdrop (Ark UI Dialog.Backdrop). Already rendered by DialogContent; use it when building custom content.",
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "DialogPortal",
      description: "A Solid Portal. Already used by DialogContent; use it when building custom content.",
      props: [{ name: "mount", type: "Node", default: "document.body", description: "Where to render the children." }],
    },
  ],
} satisfies ComponentContent
