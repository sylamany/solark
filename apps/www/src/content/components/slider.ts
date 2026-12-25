import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Keep the value in a signal with value and onValueChange to show it or set it from elsewhere.",
    },
    {
      slug: "vertical",
      title: "Vertical",
      description: 'Set orientation="vertical" inside a container with a height. Name each thumb with getAriaLabel when there is no visible label.',
    },
    { slug: "disabled", title: "Disabled", description: "Set disabled to block interaction. This one is also a range with two thumbs." },
  ],
  apiNotes: [
    "Slider wraps Ark UI's Slider.Root and renders the track, range and one thumb per value. It accepts every Root prop.",
  ],
  api: [
    {
      name: "Slider",
      description: "A slider with one thumb per value. Children (label, value) render above the track.",
      props: [
        { name: "value", type: "number[]", description: "The controlled value. One number per thumb." },
        { name: "defaultValue", type: "number[]", description: "The initial value when uncontrolled, e.g. [50] or [20, 80]." },
        {
          name: "onValueChange",
          type: "(details: { value: number[] }) => void",
          description: "Called on every change while dragging.",
        },
        {
          name: "onValueChangeEnd",
          type: "(details: { value: number[] }) => void",
          description: "Called once when the user releases the thumb.",
        },
        { name: "min", type: "number", default: "0", description: "The minimum value." },
        { name: "max", type: "number", default: "100", description: "The maximum value." },
        { name: "step", type: "number", default: "1", description: "The step between values." },
        {
          name: "minStepsBetweenThumbs",
          type: "number",
          default: "0",
          description: "The minimum number of steps between thumbs in a range.",
        },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "The direction of the track." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the slider." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the value but blocks changes." },
        { name: "getAriaLabel", type: "(details: { index: number }) => string", description: "Returns the accessible name of the thumb at index." },
        { name: "name", type: "string", description: "The name used for form submission." },
        { name: "class", type: "string", description: "Extra classes for the root, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-orientation", value: '"horizontal" | "vertical"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-dragging", value: "Present while a thumb is dragged" },
        { name: "data-focus", value: "Present when a thumb has focus" },
        { name: "data-invalid", value: "Present when invalid" },
      ],
    },
    {
      name: "SliderLabel",
      description: "Names the thumbs for screen readers.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [{ name: "data-disabled", value: "Present when disabled" }],
    },
    {
      name: "SliderValue",
      description: 'Shows the current value, or "20 - 80" for a range. Pass children to render your own text.',
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
  ],
} satisfies ComponentContent
