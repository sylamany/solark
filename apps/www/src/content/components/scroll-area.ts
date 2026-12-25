import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "horizontal",
      title: "Horizontal",
      description: 'Add a ScrollBar with orientation="horizontal" and give the content w-max to scroll sideways.',
    },
    {
      slug: "both-axes",
      title: "Both axes",
      description: "A wide, tall table scrolls in both directions. The vertical bar is built in; add the horizontal one.",
    },
  ],
  apiNotes: [
    "ScrollArea wraps Ark UI's ScrollArea and accepts all Root props. It renders the viewport, content, a vertical scrollbar and the corner for you.",
    "The native scrollbar is hidden; the custom bars only show when their axis overflows. Give ScrollArea a fixed height or width.",
  ],
  api: [
    {
      name: "ScrollArea",
      description: "A scrollable box with custom scrollbars. Children go inside the viewport.",
      props: [
        { name: "children", type: "JSX.Element", description: "The scrollable content. Add a horizontal ScrollBar as a child to scroll sideways." },
        { name: "ids", type: "Partial<{ root, viewport, content, scrollbar, thumb }>", description: "Custom ids for the parts." },
        { name: "class", type: "string", description: "Extra classes for the root, merged with tailwind-merge. Set the size here, e.g. h-72." },
      ],
      dataAttributes: [
        { name: "data-overflow-x", value: "Present when the content overflows horizontally." },
        { name: "data-overflow-y", value: "Present when the content overflows vertically." },
        { name: "data-at-top / data-at-bottom", value: "Present when scrolled to that edge." },
        { name: "data-at-left / data-at-right", value: "Present when scrolled to that edge." },
      ],
    },
    {
      name: "ScrollBar",
      description: "A scrollbar with a draggable thumb. ScrollArea already includes a vertical one.",
      props: [
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "Which axis the bar scrolls.",
        },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-orientation", value: '"vertical" | "horizontal"' },
        { name: "data-scrolling", value: "Present while the content is scrolling." },
        { name: "data-dragging", value: "Present while the thumb is dragged." },
        { name: "data-hover", value: "Present while the pointer is over the scroll area." },
      ],
    },
  ],
} satisfies ComponentContent
