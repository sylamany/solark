import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "with-label", title: "With label", description: "Pair it with a Label and some helper text." },
    {
      slug: "with-button",
      title: "With button",
      description: "Control the value with a signal and disable the submit button while it is empty.",
    },
    {
      slug: "invalid",
      title: "Invalid",
      description: "Set aria-invalid to show the error styles, here when the text is over the character limit.",
    },
    { slug: "disabled", title: "Disabled", description: "Set disabled to block input and dim the field." },
  ],
  apiNotes: [
    "Textarea is a styled native textarea, so it accepts every textarea attribute. It grows with its content (field-sizing: content).",
  ],
  api: [
    {
      name: "Textarea",
      description: "A multi-line text field that grows with its content.",
      props: [
        { name: "value", type: "string", description: "The value. Pair with onInput to control it." },
        { name: "placeholder", type: "string", description: "Text shown while empty." },
        { name: "rows", type: "number", description: "The visible height in lines. min-h-16 still applies." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the field and dims it." },
        { name: "aria-invalid", type: "boolean", description: "Shows the destructive border and ring." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
  ],
} satisfies ComponentContent
