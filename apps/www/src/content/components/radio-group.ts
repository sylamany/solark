import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Pass value and onValueChange to keep the selection in your own signal.",
    },
    {
      slug: "horizontal",
      title: "Horizontal",
      description: 'Set orientation="horizontal" to lay items out in a row. Arrow keys follow the orientation.',
    },
    {
      slug: "form",
      title: "In a form",
      description: "Give the group a name and the checked value is submitted with the form, like native radios.",
    },
  ],
  apiNotes: [
    "RadioGroup wraps Ark UI's RadioGroup.Root and accepts all of its props.",
    "RadioGroupItem renders the item, its control, its text and a hidden native input, so you only pass a value and a label.",
  ],
  api: [
    {
      name: "RadioGroup",
      description: "The root. Holds the selected value and lays out its items.",
      props: [
        { name: "value", type: "string | null", description: "The selected value (controlled)." },
        { name: "defaultValue", type: "string | null", description: "The initially selected value (uncontrolled)." },
        {
          name: "onValueChange",
          type: "(details: { value: string | null }) => void",
          description: "Called when the selection changes.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"vertical"',
          description: "Layout and arrow-key direction. Horizontal groups wrap in a flex row.",
        },
        { name: "name", type: "string", description: "Name of the hidden inputs, used in form submission." },
        { name: "form", type: "string", description: "Id of the form the hidden inputs belong to." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables every item." },
        { name: "readOnly", type: "boolean", default: "false", description: "Prevents changing the value while keeping it focusable." },
        { name: "required", type: "boolean", default: "false", description: "Marks the group as required for form validation." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks the group as invalid; controls get a destructive border." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-orientation", value: '"horizontal" | "vertical"' },
        { name: "data-disabled", value: "Present when the group is disabled." },
      ],
    },
    {
      name: "RadioGroupLabel",
      description: "A visible label for the whole group, linked to it with aria-labelledby.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "RadioGroupItem",
      description: "One option. Children become the item's label text.",
      props: [
        { name: "value", type: "string", required: true, description: "The value this item selects." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables this item only." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks this item as invalid." },
        { name: "children", type: "JSX.Element", description: "The label shown next to the control." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-disabled", value: "Present when the item is disabled." },
        { name: "data-focus-visible", value: "Present when the item has keyboard focus." },
        { name: "data-invalid", value: "Present when the item is invalid." },
      ],
    },
  ],
} satisfies ComponentContent
