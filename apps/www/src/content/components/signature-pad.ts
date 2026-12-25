import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "save-image",
      title: "Save as image",
      description: "Use onDrawEnd and its getDataUrl helper to turn the strokes into a PNG, for example to preview or upload it.",
    },
    {
      slug: "custom-stroke",
      title: "Custom stroke",
      description: "Pass drawing options to change the ink colour and pen size. fill must be a real CSS colour, not a CSS variable.",
    },
    { slug: "disabled", title: "Disabled", description: "Set disabled to block drawing and dim the pad." },
  ],
  apiNotes: [
    "SignaturePad wraps Ark UI's SignaturePad.Root and renders the control, segment, guide line and clear button for you. It accepts every Root prop.",
  ],
  api: [
    {
      name: "SignaturePad",
      description: "The drawing area with a guide line and a clear button. Children render above the box.",
      props: [
        {
          name: "onDrawEnd",
          type: "(details: { paths: string[]; getDataUrl: (type, quality?) => Promise<string> }) => void",
          description: "Called when a stroke ends. paths are SVG path strings; getDataUrl renders them as image/png, image/jpeg or image/svg+xml.",
        },
        { name: "onDraw", type: "(details: { paths: string[] }) => void", description: "Called continuously while drawing." },
        {
          name: "drawing",
          type: "{ fill?: string; size?: number; simulatePressure?: boolean; ... }",
          default: "{ size: 2, simulatePressure: true }",
          description: "Stroke options. Without fill, the stroke uses the theme's foreground colour.",
        },
        { name: "paths", type: "string[]", description: "The controlled strokes." },
        { name: "defaultPaths", type: "string[]", description: "The initial strokes when uncontrolled." },
        { name: "disabled", type: "boolean", default: "false", description: "Prevents drawing and dims the pad." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the strokes but blocks new ones." },
        { name: "required", type: "boolean", default: "false", description: "Marks the pad as required." },
        { name: "name", type: "string", description: "The name used for form submission." },
        { name: "class", type: "string", description: "Extra classes for the root, merged with tailwind-merge." },
      ],
      dataAttributes: [{ name: "data-disabled", value: "Present when disabled" }],
    },
    {
      name: "SignaturePadLabel",
      description: "Names the pad for screen readers. Clicking it focuses the pad.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-required", value: "Present when required" },
      ],
    },
  ],
} satisfies ComponentContent
