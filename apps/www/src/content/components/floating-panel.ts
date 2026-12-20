import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Open and close the panel from your own state with open and onOpenChange." },
    { slug: "size-limits", title: "Size limits", description: "Bound resizing with minSize and maxSize, and track the size with size and onSizeChange." },
    { slug: "static", title: "Fixed position", description: "Turn off moving and resizing with draggable={false} and resizable={false}, and place it with defaultPosition." },
  ],
  apiNotes: [
    "FloatingPanel wraps Ark UI's FloatingPanel and accepts all its Root props. Unlike Ark, Escape closes it by default; pass closeOnEscape={false} to keep it open.",
    "FloatingPanelHeader is the drag handle and includes the minimize, maximize, restore and close buttons; FloatingPanelContent includes resize handles on every edge and corner.",
  ],
  api: [
    {
      name: "FloatingPanel",
      description: "The root (Ark UI FloatingPanel.Root). Holds the open state, position, size and stage; renders no element.",
      props: [
        { name: "open", type: "boolean", description: "Whether the panel is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the panel starts open." },
        { name: "onOpenChange", type: "(details: { open: boolean }) => void", description: "Called when the panel opens or closes." },
        { name: "size", type: "{ width: number; height: number }", description: "The panel size (controlled)." },
        { name: "defaultSize", type: "{ width: number; height: number }", description: "The initial size." },
        { name: "onSizeChange", type: "(details: { size: Size }) => void", description: "Called while the panel is resized." },
        { name: "minSize", type: "{ width: number; height: number }", description: "The smallest size allowed when resizing." },
        { name: "maxSize", type: "{ width: number; height: number }", description: "The largest size allowed when resizing." },
        { name: "position", type: "{ x: number; y: number }", description: "The panel position (controlled)." },
        { name: "defaultPosition", type: "{ x: number; y: number }", description: "The initial position. By default the panel opens next to the trigger." },
        { name: "onPositionChange", type: "(details: { position: Point }) => void", description: "Called while the panel is dragged." },
        { name: "draggable", type: "boolean", default: "true", description: "Allow moving the panel by its header." },
        { name: "resizable", type: "boolean", default: "true", description: "Allow resizing the panel from its edges." },
        { name: "lockAspectRatio", type: "boolean", description: "Keep the width-to-height ratio while resizing." },
        { name: "closeOnEscape", type: "boolean", default: "true", description: "Close when Escape is pressed." },
        { name: "onStageChange", type: '(details: { stage: "minimized" | "maximized" | "default" }) => void', description: "Called when the panel is minimized, maximized or restored." },
        { name: "persistRect", type: "boolean", description: "Remember the position and size when the panel is closed and reopened." },
        { name: "getBoundaryEl", type: "() => HTMLElement | null", description: "Keep the panel inside this element instead of the viewport." },
        { name: "gridSize", type: "number", default: "1", description: "Snap dragging and resizing to this many pixels." },
        { name: "disabled", type: "boolean", description: "Disables dragging, resizing and the stage buttons." },
      ],
    },
    {
      name: "FloatingPanelTrigger",
      description: "Toggles the panel (Ark UI FloatingPanel.Trigger).",
      props: [{ name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element, such as a Button, with the trigger's props." }],
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "FloatingPanelContent",
      description: "The panel itself, rendered in a portal, with resize handles built in.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-dragging", value: "Present while being dragged" },
        { name: "data-minimized", value: "Present when minimized" },
        { name: "data-maximized", value: "Present when maximized" },
        { name: "data-topmost", value: "Present on the panel in front, when several are open" },
      ],
    },
    {
      name: "FloatingPanelHeader",
      description: "The drag handle (Ark UI FloatingPanel.Header inside DragTrigger). Your children go on the left; minimize, maximize, restore and close buttons are added on the right.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "FloatingPanelTitle",
      description: "The panel title (Ark UI FloatingPanel.Title), truncated when too long.",
    },
    {
      name: "FloatingPanelBody",
      description: "The scrollable content area (Ark UI FloatingPanel.Body).",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
  ],
} satisfies ComponentContent
