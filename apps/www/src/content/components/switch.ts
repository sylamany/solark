import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Keep the state in a signal with checked and onCheckedChange.",
    },
    { slug: "disabled", title: "Disabled", description: "Set disabled to block toggling, whether on or off." },
    {
      slug: "settings-form",
      title: "In a form",
      description: "Give each switch a name. It renders a hidden checkbox, so checked switches are submitted with the form.",
    },
  ],
  apiNotes: [
    "Switch wraps Ark UI's Switch.Root and renders the control, thumb and hidden input. It accepts every Root prop.",
  ],
  api: [
    {
      name: "Switch",
      description: "A toggle switch. Children (usually a SwitchLabel) render after the control.",
      props: [
        { name: "checked", type: "boolean", description: "The controlled checked state." },
        { name: "defaultChecked", type: "boolean", default: "false", description: "The initial state when uncontrolled." },
        {
          name: "onCheckedChange",
          type: "(details: { checked: boolean }) => void",
          description: "Called when the switch is toggled.",
        },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the switch." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the state but blocks changes." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks the switch as invalid." },
        { name: "required", type: "boolean", default: "false", description: "Marks the switch as required." },
        { name: "name", type: "string", description: "The name used for form submission." },
        { name: "value", type: "string | number", default: '"on"', description: "The value submitted when checked." },
        { name: "class", type: "string", description: "Extra classes for the root, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-focus-visible", value: "Present when focused with the keyboard" },
        { name: "data-invalid", value: "Present when invalid" },
        { name: "data-readonly", value: "Present when read-only" },
      ],
    },
    {
      name: "SwitchLabel",
      description: "The text label. Clicking it toggles the switch.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-disabled", value: "Present when disabled" },
      ],
    },
  ],
} satisfies ComponentContent
