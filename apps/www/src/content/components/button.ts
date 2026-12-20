import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "sizes", title: "Sizes", description: 'Use the size prop. "icon" makes a square button; give it an aria-label.' },
    { slug: "with-icon", title: "With icon", description: "Put a lucide icon next to the label. Icons are sized and spaced for you." },
    { slug: "loading", title: "Loading", description: "Disable the button and show a spinner while an action runs." },
    { slug: "as-link", title: "As a link", description: "Use asChild to render the button styles on another element, such as an anchor." },
  ],
  apiNotes: [
    "Button renders Ark UI's ark.button, so it accepts every native <button> attribute plus asChild.",
  ],
  api: [
    {
      name: "Button",
      description: "A button with variants and sizes.",
      props: [
        {
          name: "variant",
          type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
          default: '"default"',
          description: "The visual style.",
        },
        { name: "size", type: '"default" | "sm" | "lg" | "icon"', default: '"default"', description: "The height and padding." },
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element with the button's props and classes (Ark UI's asChild).",
        },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the button and dims it." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
    {
      name: "buttonVariants",
      description:
        "The class-variance-authority function behind Button. Call it to give other elements button styles, e.g. buttonVariants({ variant: \"outline\", size: \"sm\" }).",
      props: [
        { name: "variant", type: "ButtonProps[\"variant\"]", default: '"default"', description: "Same as Button's variant." },
        { name: "size", type: "ButtonProps[\"size\"]", default: '"default"', description: "Same as Button's size." },
      ],
    },
  ],
} satisfies ComponentContent
