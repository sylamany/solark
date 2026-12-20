import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Pass checked and onCheckedChange to keep the state in your own signal.",
    },
    {
      slug: "indeterminate",
      title: "Indeterminate",
      description: 'Set checked to "indeterminate" for a parent checkbox when only some children are checked.',
    },
    {
      slug: "form",
      title: "In a form",
      description: "Give it a name and value to post with the form. Set invalid to show the error style.",
    },
  ],
  apiNotes: [
    "Checkbox wraps Ark UI's Checkbox. The root renders a label with the box, its indicator and a hidden native input, so put CheckboxLabel inside it.",
    "Both parts accept every prop of their Ark UI counterparts, including asChild.",
  ],
  api: [
    {
      name: "Checkbox",
      description: "The root: a clickable label that contains the box and a hidden input for forms.",
      props: [
        { name: "checked", type: 'boolean | "indeterminate"', description: "The checked state (controlled)." },
        {
          name: "defaultChecked",
          type: 'boolean | "indeterminate"',
          default: "false",
          description: "The checked state on first render (uncontrolled).",
        },
        {
          name: "onCheckedChange",
          type: '(details: { checked: boolean | "indeterminate" }) => void',
          description: "Called when the checked state changes.",
        },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the checkbox and dims it." },
        { name: "invalid", type: "boolean", default: "false", description: "Shows the error style and sets aria-invalid." },
        { name: "required", type: "boolean", default: "false", description: "Marks the input as required for form validation." },
        { name: "readOnly", type: "boolean", default: "false", description: "The state can't be changed by the user." },
        { name: "name", type: "string", description: "The field name used when the form is submitted." },
        { name: "value", type: "string", default: '"on"', description: "The value posted when checked." },
        { name: "form", type: "string", description: "The id of the form the hidden input belongs to." },
        { name: "class", type: "string", description: "Extra classes for the root label." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked" | "indeterminate"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-invalid", value: "Present when invalid" },
        { name: "data-readonly", value: "Present when read-only" },
        { name: "data-required", value: "Present when required" },
        { name: "data-focus-visible", value: "Present when focused with the keyboard" },
        { name: "data-hover", value: "Present when hovered" },
      ],
    },
    {
      name: "CheckboxLabel",
      description: "The text next to the box. Place it inside Checkbox.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked" | "indeterminate"' },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
  ],
} satisfies ComponentContent
