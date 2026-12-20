import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "sizes", title: "Sizes", description: "Change the size and shape with classes such as size-12 or rounded-lg." },
    {
      slug: "fallback",
      title: "Fallback",
      description: "When the image fails to load, the fallback shows instead. onStatusChange reports the load status.",
    },
    { slug: "group", title: "Group", description: "Overlap avatars with negative spacing and a ring in the background color." },
  ],
  apiNotes: ["Avatar wraps Ark UI's Avatar. Each part accepts every prop of its Ark UI counterpart, including asChild."],
  api: [
    {
      name: "Avatar",
      description: "The root. A round 32px box that tracks whether the image has loaded.",
      props: [
        {
          name: "onStatusChange",
          type: '(details: { status: "loaded" | "error" }) => void',
          description: "Called when the image loads or fails to load.",
        },
        { name: "class", type: "string", description: "Extra classes, e.g. size-10 or rounded-lg." },
      ],
    },
    {
      name: "AvatarImage",
      description: "The image. Hidden until it has loaded.",
      props: [
        { name: "src", type: "string", description: "The image URL." },
        { name: "alt", type: "string", description: "Alternative text for the image." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [{ name: "data-state", value: '"visible" | "hidden"' }],
    },
    {
      name: "AvatarFallback",
      description: "Shown while the image loads or when it fails, e.g. initials or an icon.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [{ name: "data-state", value: '"visible" | "hidden"' }],
    },
  ],
} satisfies ComponentContent
