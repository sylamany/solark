import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "with-label",
      title: "With a label",
      description: "Put text between two flexible separators, as in sign-in forms.",
    },
    {
      slug: "toolbar",
      title: "In a toolbar",
      description: 'A vertical separator splits groups of buttons. decorative={false} exposes it to screen readers.',
    },
    {
      slug: "list",
      title: "Between list items",
      description: "Separate stacked sections. A horizontal separator fills the available width.",
    },
  ],
  apiNotes: [
    "Separator renders Ark UI's ark.div, so it accepts every native div attribute plus asChild.",
    'It is decorative by default (role="none"). Set decorative to false when it separates content meaningfully.',
  ],
  api: [
    {
      name: "Separator",
      description: "A thin horizontal or vertical line.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Horizontal fills the width; vertical fills the height of its parent.",
        },
        {
          name: "decorative",
          type: "boolean",
          default: "true",
          description: 'When true, role="none" hides it from assistive tech. When false, it gets role="separator" and aria-orientation.',
        },
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element with the separator's props (Ark UI's asChild).",
        },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [{ name: "data-orientation", value: '"horizontal" | "vertical"' }],
    },
  ],
} satisfies ComponentContent
