import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Keep the Color in a signal with value and onValueChange, and use it elsewhere with toString().",
    },
    {
      slug: "form",
      title: "In a form",
      description: "Give it a name to post the color with the form. Values are posted as hsla() strings.",
    },
    { slug: "disabled", title: "Disabled and read-only", description: "Set disabled or readOnly to block changes." },
  ],
  apiNotes: [
    "ColorPicker wraps Ark UI's ColorPicker. Values are Color objects: create them with parseColor, e.g. parseColor(\"#3b82f6\").",
    "ColorPickerContent already contains the saturation area, hue and alpha sliders and, in Chromium, an eye dropper.",
  ],
  api: [
    {
      name: "ColorPicker",
      description: "The root. Holds the color and renders a hidden input for forms.",
      props: [
        { name: "value", type: "Color", description: "The color (controlled)." },
        { name: "defaultValue", type: "Color", description: "The color on first render (uncontrolled)." },
        {
          name: "onValueChange",
          type: "(details: { value: Color; valueAsString: string }) => void",
          description: "Called on every change, including while dragging.",
        },
        {
          name: "onValueChangeEnd",
          type: "(details: { value: Color; valueAsString: string }) => void",
          description: "Called when the user stops dragging or commits a value.",
        },
        {
          name: "defaultFormat",
          type: '"rgba" | "hsla" | "hsba"',
          default: '"hsla"',
          description: "The format the value is kept and posted in.",
        },
        { name: "open", type: "boolean", description: "Whether the popover is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the popover starts open." },
        {
          name: "onOpenChange",
          type: "(details: { open: boolean; value: Color }) => void",
          description: "Called when the popover opens or closes.",
        },
        { name: "name", type: "string", description: "The field name used when the form is submitted." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the picker." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the color but blocks changes." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks the picker as invalid." },
        { name: "required", type: "boolean", default: "false", description: "Marks the input as required." },
        {
          name: "closeOnSelect",
          type: "boolean",
          default: "false",
          description: "Close the popover when a swatch is picked.",
        },
        {
          name: "positioning",
          type: "PositioningOptions",
          description: 'Where the popover is placed, e.g. { placement: "bottom-start" }.',
        },
        { name: "class", type: "string", description: "Extra classes for the root." },
      ],
      dataAttributes: [
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-readonly", value: "Present when read-only" },
        { name: "data-invalid", value: "Present when invalid" },
      ],
    },
    {
      name: "ColorPickerLabel",
      description: "The label for the picker.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "ColorPickerControl",
      description: "A swatch button that opens the popover, and a hex input.",
      props: [{ name: "class", type: "string", description: "Extra classes for the row." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
    {
      name: "ColorPickerContent",
      description: "The popover, rendered in a portal, with the area, hue and alpha sliders. Children go below them.",
      props: [{ name: "class", type: "string", description: "Extra classes for the popover." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: 'The current placement, e.g. "bottom"' },
      ],
    },
    {
      name: "ColorPickerSwatchGroup",
      description: "A wrapping row for preset swatches.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "ColorPickerSwatch",
      description: "A preset color button. Picking it sets the value.",
      props: [
        { name: "value", type: "string | Color", required: true, description: 'The preset color, e.g. "#ef4444".' },
        { name: "disabled", type: "boolean", default: "false", description: "Disables this swatch." },
        { name: "class", type: "string", description: "Extra classes, e.g. a different size." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-value", value: "The swatch color as a string" },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
    {
      name: "parseColor",
      description: 'Re-exported from Ark UI. Turns a CSS color string into a Color, e.g. parseColor("hsl(220, 90%, 56%)").',
      props: [{ name: "value", type: "string", required: true, description: "A hex, rgb(a), hsl(a) or hsb(a) color string." }],
    },
  ],
} satisfies ComponentContent
