import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "without-viewport", title: "Without viewport", description: "Set viewport={false} to open each item's content under its own trigger." },
    { slug: "links", title: "Links only", description: "Top-level links styled with navigationMenuTriggerStyle. current marks the active page." },
    { slug: "controlled", title: "Controlled", description: "Control the open item with value and onValueChange. disableHoverTrigger opens items on click only." },
  ],
  apiNotes: [
    "NavigationMenu wraps Ark UI's NavigationMenu. Each part accepts every prop of the matching Ark UI part.",
  ],
  api: [
    {
      name: "NavigationMenu",
      description: "The root nav element. Renders a NavigationMenuViewport after its children unless viewport is false.",
      props: [
        { name: "viewport", type: "boolean", default: "true", description: "Show all content in one shared, animated panel under the list. Off: each opens under its own trigger." },
        { name: "value", type: "string", description: "The value of the open item (controlled). An empty string means none." },
        { name: "defaultValue", type: "string", description: "The initially open item when uncontrolled." },
        { name: "onValueChange", type: "(details: { value: string }) => void", description: "Called when the open item changes." },
        { name: "openDelay", type: "number", default: "200", description: "Milliseconds of hover before an item opens." },
        { name: "closeDelay", type: "number", default: "300", description: "Milliseconds after the pointer leaves before it closes." },
        { name: "disableHoverTrigger", type: "boolean", default: "false", description: "Do not open items on hover." },
        { name: "disableClickTrigger", type: "boolean", default: "false", description: "Do not open items on click." },
        { name: "disablePointerLeaveClose", type: "boolean", default: "false", description: "Keep the item open when the pointer leaves." },
      ],
      dataAttributes: [
        { name: "data-viewport", value: "true | false" },
        { name: "data-orientation", value: '"horizontal" | "vertical"' },
      ],
    },
    {
      name: "NavigationMenuList",
      description: "The row of items.",
    },
    {
      name: "NavigationMenuItem",
      description: "One entry: a trigger with content, or a single link.",
      props: [
        { name: "value", type: "string", required: true, description: "A unique value, used as the root's value when open." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the item." },
      ],
    },
    {
      name: "NavigationMenuTrigger",
      description: "The button that opens its item's content, with a rotating chevron.",
      props: [{ name: "disabled", type: "boolean", default: "false", description: "Disables the trigger." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled." },
      ],
    },
    {
      name: "NavigationMenuContent",
      description: "The panel shown when its item is open. Sized by its own content, so give it a width.",
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "NavigationMenuLink",
      description: "A link inside content, or a top-level link.",
      props: [
        { name: "href", type: "string", description: "The link target." },
        { name: "current", type: "boolean", default: "false", description: "Marks the link as the current page (aria-current and data-current)." },
        { name: "closeOnClick", type: "boolean", default: "true", description: "Close the menu when the link is clicked." },
        { name: "onSelect", type: "(event: CustomEvent) => void", description: "Called when the link is selected." },
      ],
      dataAttributes: [{ name: "data-current", value: "Present when current is true." }],
    },
    {
      name: "NavigationMenuViewport",
      description: "The shared panel that shows the open content and animates its size. Rendered by NavigationMenu, so you rarely use it directly.",
      dataAttributes: [{ name: "data-state", value: '"open" | "closed"' }],
    },
    {
      name: "navigationMenuTriggerStyle",
      description: "Returns the trigger's class string. Use it to make a NavigationMenuLink look like a trigger.",
    },
  ],
} satisfies ComponentContent
