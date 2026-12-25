import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Own the selection with value and onValueChange. The value is always an array of item values." },
    { slug: "multiple", title: "Multiple", description: "Set multiple to pick several items. closeOnSelect={false} keeps the list open and selectionBehavior=\"clear\" empties the input after each pick." },
    { slug: "groups", title: "Groups", description: "Pass groupBy to useListCollection, then render collection().group() with ComboboxGroup and ComboboxLabel." },
    { slug: "disabled", title: "Disabled", description: "Items with disabled: true can't be picked. The disabled prop on Combobox turns off the whole field. openOnClick opens the list when the input is clicked." },
  ],
  apiNotes: [
    "Combobox wraps Ark UI's Combobox, so every part accepts all the props of its Ark UI counterpart.",
    "Filtering is up to you: build the collection with useListCollection({ filter }) and call filter from onInputValueChange when reason is \"input-change\".",
  ],
  api: [
    {
      name: "Combobox",
      description: "The root (Ark UI Combobox.Root). Holds the state and the collection.",
      props: [
        { name: "collection", type: "ListCollection<T>", required: true, description: "The items, from useListCollection or createListCollection." },
        { name: "value", type: "string[]", description: "The selected item values (controlled)." },
        { name: "defaultValue", type: "string[]", default: "[]", description: "The initially selected item values." },
        { name: "onValueChange", type: "(details: { value: string[]; items: T[] }) => void", description: "Called when the selection changes." },
        { name: "inputValue", type: "string", description: "The text in the input (controlled)." },
        { name: "defaultInputValue", type: "string", default: '""', description: "The initial text in the input." },
        { name: "onInputValueChange", type: "(details: { inputValue: string; reason?: string }) => void", description: 'Called when the input text changes; reason is "input-change", "item-select", "clear-trigger", "script" or "interact-outside".' },
        { name: "multiple", type: "boolean", default: "false", description: "Allow selecting several items." },
        { name: "open", type: "boolean", description: "Whether the list is open (controlled)." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Whether the list starts open." },
        { name: "onOpenChange", type: "(details: { open: boolean; reason?: string }) => void", description: "Called when the list opens or closes." },
        { name: "openOnClick", type: "boolean", default: "false", description: "Open the list when the input is clicked." },
        { name: "closeOnSelect", type: "boolean", description: "Close the list after an item is picked." },
        { name: "selectionBehavior", type: '"replace" | "clear" | "preserve"', default: '"replace"', description: "What happens to the input text after a pick: show the item label, clear it, or keep what was typed." },
        { name: "inputBehavior", type: '"none" | "autohighlight" | "autocomplete"', default: '"none"', description: "Highlight the first match, or also complete the input text, while typing." },
        { name: "allowCustomValue", type: "boolean", description: "Keep typed text that doesn't match an item when the field loses focus." },
        { name: "disabled", type: "boolean", default: "false", description: "Disables the whole combobox." },
        { name: "readOnly", type: "boolean", default: "false", description: "Shows the value but prevents changes." },
        { name: "invalid", type: "boolean", default: "false", description: "Marks the field invalid." },
        { name: "name", type: "string", description: "The name used when submitting a form." },
        { name: "positioning", type: "PositioningOptions", default: '{ placement: "bottom-start" }', description: "Where the list is placed relative to the input." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-invalid", value: "Present when invalid" },
      ],
    },
    {
      name: "ComboboxInput",
      description: "The text field with a chevron trigger, wrapped in Ark UI's Combobox.Control. Props go to the input; class goes to the control wrapper.",
      props: [
        { name: "placeholder", type: "string", description: "Text shown when the input is empty." },
        { name: "class", type: "string", description: "Extra classes for the wrapper, e.g. a width." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-invalid", value: "Present when invalid" },
      ],
    },
    {
      name: "ComboboxContent",
      description: "The dropdown list, rendered in a portal inside Ark UI's positioner. At least as wide as the input.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement, e.g. bottom-start" },
      ],
    },
    {
      name: "ComboboxItem",
      description: "One option. Shows a check mark when selected.",
      props: [
        { name: "item", type: "T", required: true, description: "The collection item this option represents." },
        { name: "persistFocus", type: "boolean", description: "Keep the item highlighted after the pointer leaves it." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"checked" | "unchecked"' },
        { name: "data-highlighted", value: "Present when highlighted with the keyboard or pointer" },
        { name: "data-disabled", value: "Present when the item is disabled" },
      ],
    },
    {
      name: "ComboboxEmpty",
      description: "Content shown only when the collection has no items, e.g. after filtering.",
    },
    {
      name: "ComboboxGroup",
      description: "Groups related items (Ark UI Combobox.ItemGroup).",
    },
    {
      name: "ComboboxLabel",
      description: "The heading of a ComboboxGroup (Ark UI Combobox.ItemGroupLabel).",
    },
    {
      name: "useListCollection",
      description: "Ark UI hook that builds a filterable collection. Returns { collection, filter, set, reset, ... }.",
      props: [
        { name: "initialItems", type: "T[]", required: true, description: "The full list of items." },
        { name: "filter", type: "(itemText: string, filterText: string, item: T) => boolean", description: "Decides which items match when you call filter(text)." },
        { name: "groupBy", type: "(item: T, index: number) => string", description: "Group key for each item, used by collection().group()." },
        { name: "limit", type: "number", description: "Show at most this many items." },
        { name: "itemToValue", type: "(item: T) => string", description: "Reads an item's value. Defaults to item.value." },
        { name: "itemToString", type: "(item: T) => string", description: "Reads an item's label. Defaults to item.label." },
        { name: "isItemDisabled", type: "(item: T) => boolean", description: "Whether an item is disabled. Defaults to item.disabled." },
      ],
    },
    {
      name: "createListCollection",
      description: "Ark UI function that builds a static, non-reactive collection from { items }. Accepts the same itemToValue, itemToString, isItemDisabled and groupBy options.",
    },
    {
      name: "useFilter",
      description: "Ark UI hook returning locale-aware string matchers (contains, startsWith, endsWith). Pass Intl.Collator options such as { sensitivity: \"base\" }.",
    },
  ],
} satisfies ComponentContent
