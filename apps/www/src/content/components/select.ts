import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "The value is always an array of strings. Pass value and onValueChange to own it.",
    },
    {
      slug: "multiple",
      title: "Multiple",
      description: "Set multiple to let users pick several items. The trigger lists them comma-separated.",
    },
    {
      slug: "sizes",
      title: "Sizes and disabled",
      description: 'Use size="sm" on SelectTrigger for a compact trigger, and disabled on Select to lock it.',
    },
    {
      slug: "with-form",
      title: "With label, groups and a form",
      description:
        "Group items with labels and separators, disable an item with disabled: true, and submit the value through name.",
    },
  ],
  apiNotes: [
    "Select wraps Ark UI's Select.Root and accepts all of its props. Items come from a collection made with createListCollection.",
    "SelectContent renders in a portal. A hidden native select is included, so name and required work in forms.",
  ],
  api: [
    {
      name: "Select",
      description: "The root. Holds the collection, the value and the open state.",
      props: [
        {
          name: "collection",
          type: "ListCollection<T>",
          required: true,
          description: "The items, created with createListCollection.",
        },
        { name: "value", type: "string[]", description: "The selected values (controlled)." },
        { name: "defaultValue", type: "string[]", description: "The initially selected values (uncontrolled)." },
        {
          name: "onValueChange",
          type: "(details: { value: string[]; items: T[] }) => void",
          description: "Called when the selection changes.",
        },
        { name: "multiple", type: "boolean", default: "false", description: "Allow selecting more than one item." },
        { name: "open", type: "boolean", description: "Whether the list is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the list starts open." },
        {
          name: "onOpenChange",
          type: "(details: { open: boolean }) => void",
          description: "Called when the list opens or closes.",
        },
        { name: "closeOnSelect", type: "boolean", default: "true", description: "Close the list after an item is picked." },
        { name: "deselectable", type: "boolean", default: "false", description: "Picking the selected item again clears it." },
        { name: "name", type: "string", description: "Name of the hidden select, used in form submission." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the select." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the value but prevents changes." },
        { name: "required", type: "boolean", default: "false", description: "Requires a value for form validation." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks the select as invalid." },
        {
          name: "positioning",
          type: "PositioningOptions",
          description: 'Where the list appears relative to the trigger, e.g. { placement: "top" }.',
        },
        { name: "lazyMount", type: "boolean", default: "false", description: "Only render the content once it is first opened." },
        { name: "unmountOnExit", type: "boolean", default: "false", description: "Remove the content from the DOM when closed." },
      ],
    },
    {
      name: "SelectTrigger",
      description: "The button that opens the list. Wraps Ark's Control and Trigger and adds a chevron.",
      props: [
        { name: "size", type: '"sm" | "default"', default: '"default"', description: "The trigger height." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge. Set a width here." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-size", value: '"sm" | "default"' },
        { name: "data-placeholder-shown", value: "Present when nothing is selected." },
        { name: "data-disabled", value: "Present when the select is disabled." },
        { name: "data-invalid", value: "Present when the select is invalid." },
      ],
    },
    {
      name: "SelectValue",
      description: "Shows the selected item labels inside the trigger.",
      props: [{ name: "placeholder", type: "string", description: "Text shown when nothing is selected." }],
    },
    {
      name: "SelectContent",
      description: "The popup list, rendered in a portal and positioned next to the trigger.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: 'The resolved placement, e.g. "bottom-start".' },
      ],
    },
    {
      name: "SelectItem",
      description: "One option. Shows a check mark when selected.",
      props: [
        { name: "item", type: "T", required: true, description: "The collection item this option represents." },
        { name: "persistFocus", type: "boolean", default: "false", description: "Keep the item highlighted when the pointer leaves it." },
        { name: "children", type: "JSX.Element", description: "The label shown in the list." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-highlighted", value: "Present when the item is highlighted by pointer or keyboard." },
        { name: "data-disabled", value: "Present when the item is disabled." },
      ],
    },
    {
      name: "SelectGroup",
      description: "Groups related items. Pair it with SelectLabel.",
    },
    {
      name: "SelectLabel",
      description: "A heading for a SelectGroup.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SelectSeparator",
      description: "A horizontal line between items or groups.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "createListCollection",
      description:
        "Re-exported from Ark UI. Builds the collection Select needs from an items array. Items with label and value fields work out of the box; set disabled: true on an item to disable it.",
      props: [
        { name: "items", type: "T[]", required: true, description: "The items." },
        { name: "itemToString", type: "(item: T) => string", description: "Label of an item, if it has no label field." },
        { name: "itemToValue", type: "(item: T) => string", description: "Value of an item, if it has no value field." },
        { name: "isItemDisabled", type: "(item: T) => boolean", description: "Whether an item is disabled, if it has no disabled field." },
      ],
    },
  ],
} satisfies ComponentContent
