import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "with-action",
      title: "With action",
      description: "CardAction sits in the top-right corner of the header, next to the title and description.",
    },
    { slug: "stats", title: "Stats", description: "Small cards for dashboard metrics, with a trend badge as the action." },
    {
      slug: "with-borders",
      title: "With borders",
      description: "Add border-b to CardHeader or border-t to CardFooter and the padding adjusts to match.",
    },
  ],
  apiNotes: [
    "Card and its parts are plain styled divs. Each accepts every native <div> attribute, and class is merged with tailwind-merge.",
  ],
  api: [
    {
      name: "Card",
      description: "The container: a bordered, rounded box that stacks its parts with a gap.",
      props: [{ name: "class", type: "string", description: "Extra classes, e.g. a width such as max-w-sm." }],
    },
    {
      name: "CardHeader",
      description: "Holds the title, description and optional action. Gets bottom padding when it has border-b.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "CardTitle",
      description: "The heading of the card.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "CardDescription",
      description: "Muted text below the title.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "CardAction",
      description: "Placed inside CardHeader. Sits at the top right, spanning the title and description rows.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "CardContent",
      description: "The main body, with horizontal padding.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "CardFooter",
      description: "A row at the bottom, usually for buttons. Gets top padding when it has border-t.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
  ],
} satisfies ComponentContent
