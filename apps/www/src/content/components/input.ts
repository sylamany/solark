import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "disabled", title: "Disabled and read-only", description: "disabled dims the input and blocks interaction; readOnly keeps it selectable but not editable." },
    { slug: "file", title: "File", description: 'type="file" is styled to match, with a Label for the field name.' },
    { slug: "with-button", title: "With button", description: "Pair the input with a Button in a small form." },
    { slug: "invalid", title: "Invalid", description: "Set aria-invalid to show the error style, and link the message with aria-describedby." },
  ],
  apiNotes: [
    "Input is a styled native <input>, so it accepts every input attribute (type, value, placeholder, disabled, onInput...).",
  ],
  api: [
    {
      name: "Input",
      description: "A text field.",
      props: [
        { name: "type", type: "string", default: '"text"', description: "The input type, e.g. email, password, number, file." },
        { name: "value", type: "string | number", description: "The current value. Update it from onInput to control the input." },
        { name: "placeholder", type: "string", description: "Text shown when the input is empty." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the input and dims it." },
        { name: "readOnly", type: "boolean", default: "false", description: "Prevents editing but keeps the value selectable." },
        { name: "aria-invalid", type: "boolean", description: "Shows the destructive border and ring." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
  ],
} satisfies ComponentContent
