import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "required", title: "Required", description: "Add a visual marker for required fields and set required on the input." },
    { slug: "with-icon", title: "With icon", description: "The label is a flex row, so an icon before the text is spaced for you." },
    { slug: "disabled", title: "Disabled", description: 'Labels dim inside a parent with class "group" and data-disabled="true", or after a disabled input with class "peer".' },
    { slug: "with-textarea", title: "With textarea", description: "Label a Textarea and add a hint linked with aria-describedby." },
  ],
  apiNotes: [
    "Label renders Ark UI's ark.label, so it accepts every native <label> attribute plus asChild.",
  ],
  api: [
    {
      name: "Label",
      description: "An accessible label for a form field.",
      props: [
        { name: "for", type: "string", description: "The id of the field this label describes." },
        { name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render a different element with the label's props and classes." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
  ],
} satisfies ComponentContent
