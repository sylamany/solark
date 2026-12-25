import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Keep the selected tab in a signal with value and onValueChange.",
    },
    { slug: "with-icons", title: "With icons", description: "Put a lucide icon before the label. Icons are sized for you." },
    { slug: "disabled", title: "Disabled tab", description: "Set disabled on a TabsTrigger to make it unselectable." },
    {
      slug: "vertical",
      title: "Vertical",
      description: 'Set orientation="vertical" so arrow up/down move between tabs, and lay the list out as a column.',
    },
  ],
  apiNotes: [
    "Each part wraps the matching Ark UI Tabs part (Root, List, Trigger, Content) and accepts all of its props.",
  ],
  api: [
    {
      name: "Tabs",
      description: "The root. Holds the selected value.",
      props: [
        { name: "value", type: "string | null", description: "The controlled selected tab." },
        { name: "defaultValue", type: "string | null", description: "The initially selected tab when uncontrolled." },
        {
          name: "onValueChange",
          type: "(details: { value: string }) => void",
          description: "Called when the selected tab changes.",
        },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Which arrow keys move focus." },
        {
          name: "activationMode",
          type: '"automatic" | "manual"',
          default: '"automatic"',
          description: "Whether a tab is selected when it gets focus, or only on Enter / click.",
        },
        { name: "loopFocus", type: "boolean", default: "true", description: "Whether keyboard focus wraps from the last tab to the first." },
        { name: "lazyMount", type: "boolean", default: "false", description: "Render a tab's content only once it is first selected." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Remove a tab's content when it is deselected." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [{ name: "data-orientation", value: '"horizontal" | "vertical"' }],
    },
    {
      name: "TabsList",
      description: "The muted bar that holds the triggers.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [{ name: "data-orientation", value: '"horizontal" | "vertical"' }],
    },
    {
      name: "TabsTrigger",
      description: "A button that selects its tab.",
      props: [
        { name: "value", type: "string", required: true, description: "The tab this trigger selects." },
        { name: "disabled", type: "boolean", default: "false", description: "Makes the tab unselectable." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-selected", value: "Present on the selected tab" },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-value", value: "The trigger's value" },
        { name: "data-orientation", value: '"horizontal" | "vertical"' },
      ],
    },
    {
      name: "TabsContent",
      description: "The panel shown when its tab is selected.",
      props: [
        { name: "value", type: "string", required: true, description: "The tab this panel belongs to." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-selected", value: "Present when visible" },
        { name: "data-orientation", value: '"horizontal" | "vertical"' },
      ],
    },
  ],
} satisfies ComponentContent
