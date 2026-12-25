import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "with-icon", title: "With icon", description: "Put a lucide icon inside. Icons are sized to fit the badge." },
    { slug: "counter", title: "Counter", description: "Make it round with rounded-full and tabular numbers for counts." },
    {
      slug: "as-link",
      title: "As a link",
      description: "Use asChild to render the badge as an anchor. Links get a hover color.",
    },
  ],
  apiNotes: ["Badge renders Ark UI's ark.span, so it accepts every native <span> attribute plus asChild."],
  api: [
    {
      name: "Badge",
      description: "A small label for status, counts or tags.",
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "destructive" | "outline"',
          default: '"default"',
          description: "The visual style.",
        },
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element, such as an anchor, with the badge's props and classes.",
        },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
    {
      name: "badgeVariants",
      description:
        'The class-variance-authority function behind Badge. Call it to give other elements badge styles, e.g. badgeVariants({ variant: "outline" }).',
      props: [{ name: "variant", type: 'BadgeProps["variant"]', default: '"default"', description: "Same as Badge's variant." }],
    },
  ],
} satisfies ComponentContent
