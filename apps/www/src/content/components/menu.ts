import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "with-icons", title: "With icons", description: "Put lucide icons and shortcuts in items. Disabled items are skipped by keyboard navigation." },
    { slug: "checkboxes", title: "Checkboxes", description: "Toggle several options with MenuCheckboxItem. closeOnSelect={false} keeps the menu open." },
    { slug: "on-select", title: "Handling selection", description: "Listen to onSelect on the Menu to get the value of the chosen item." },
    { slug: "row-actions", title: "Row actions", description: "An icon button trigger with the menu aligned to its end, as in a table row." },
  ],
  apiNotes: [
    "Menu wraps Ark UI's Menu. Each part accepts every prop of the matching Ark UI part, and MenuContent renders its own Portal and Positioner.",
  ],
  api: [
    {
      name: "Menu",
      description: "The root. Holds the open state and positioning (Ark UI Menu.Root).",
      props: [
        { name: "open", type: "boolean", description: "The controlled open state." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "The initial open state when uncontrolled." },
        { name: "onOpenChange", type: "(details: { open: boolean }) => void", description: "Called when the menu opens or closes." },
        { name: "onSelect", type: "(details: { value: string }) => void", description: "Called when an item is selected." },
        { name: "closeOnSelect", type: "boolean", default: "true", description: "Close the menu when an item is selected." },
        { name: "positioning", type: "PositioningOptions", description: 'Where the content is placed, e.g. { placement: "bottom-end", gutter: 8 }.' },
        { name: "loopFocus", type: "boolean", default: "false", description: "Wrap keyboard focus from the last item to the first." },
        { name: "typeahead", type: "boolean", default: "true", description: "Move focus to an item by typing its first letters." },
        { name: "lazyMount", type: "boolean", default: "false", description: "Mount the content only when first opened." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Unmount the content when closed." },
      ],
    },
    {
      name: "MenuTrigger",
      description: "The button that toggles the menu.",
      props: [
        { name: "asChild", type: "(props: () => object) => JSX.Element", description: "Render your own element, such as a Button, with the trigger's props." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement of the content." },
      ],
    },
    {
      name: "MenuContent",
      description: "The floating panel with the items. Rendered in a Portal inside a Positioner.",
      props: [{ name: "class", type: "string", description: "Extra classes, e.g. a width such as w-56." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement, used for the slide-in animation." },
      ],
    },
    {
      name: "MenuItem",
      description: "An actionable item.",
      props: [
        { name: "value", type: "string", required: true, description: "A unique value, passed to onSelect." },
        { name: "variant", type: '"default" | "destructive"', default: '"default"', description: "Destructive colors the item red." },
        { name: "inset", type: "boolean", default: "false", description: "Add left padding to line up with items that have an indicator." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the item." },
        { name: "closeOnSelect", type: "boolean", description: "Override the root's closeOnSelect for this item." },
        { name: "onSelect", type: "() => void", description: "Called when this item is selected." },
        { name: "valueText", type: "string", description: "The text used for typeahead, if it differs from the content." },
      ],
      dataAttributes: [
        { name: "data-highlighted", value: "Present when the item has keyboard or pointer focus." },
        { name: "data-disabled", value: "Present when disabled." },
        { name: "data-variant", value: '"default" | "destructive"' },
      ],
    },
    {
      name: "MenuCheckboxItem",
      description: "An item that toggles on and off, with a check indicator.",
      props: [
        { name: "value", type: "string", required: true, description: "A unique value for the item." },
        { name: "checked", type: "boolean", required: true, description: "Whether the item is checked." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when the item is toggled." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the item." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-highlighted", value: "Present when the item has focus." },
      ],
    },
    {
      name: "MenuRadioGroup",
      description: "Groups MenuRadioItem so only one is selected.",
      props: [
        { name: "value", type: "string", description: "The selected value." },
        { name: "onValueChange", type: "(details: { value: string }) => void", description: "Called when another item is selected." },
      ],
    },
    {
      name: "MenuRadioItem",
      description: "An item in a MenuRadioGroup, with a dot indicator.",
      props: [
        { name: "value", type: "string", required: true, description: "The value set on the group when selected." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the item." },
      ],
      dataAttributes: [{ name: "data-state", value: '"checked" | "unchecked"' }],
    },
    {
      name: "MenuGroup",
      description: "Groups related items (Ark UI Menu.ItemGroup).",
    },
    {
      name: "MenuLabel",
      description: "A non-interactive heading. A plain div, so it also works outside a MenuGroup.",
      props: [{ name: "inset", type: "boolean", default: "false", description: "Add left padding to line up with inset items." }],
    },
    {
      name: "MenuSeparator",
      description: "A line between groups of items.",
    },
    {
      name: "MenuShortcut",
      description: "A span for a keyboard shortcut, pushed to the end of the item. Display only: it does not bind the key.",
    },
    {
      name: "MenuSub",
      description: "A nested menu. Put a MenuSubTrigger and a MenuContent inside. Accepts the same props as Menu.",
    },
    {
      name: "MenuSubTrigger",
      description: "The item that opens a nested menu, with a chevron (Ark UI Menu.TriggerItem).",
      props: [
        { name: "inset", type: "boolean", default: "false", description: "Add left padding to line up with inset items." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-highlighted", value: "Present when the item has focus." },
      ],
    },
  ],
} satisfies ComponentContent
