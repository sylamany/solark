import { For } from "solid-js"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  useFilter,
  useListCollection,
} from "@/registry/default/ui/combobox"

const foods = [
  { label: "Apple", value: "apple", type: "Fruits" },
  { label: "Banana", value: "banana", type: "Fruits" },
  { label: "Mango", value: "mango", type: "Fruits" },
  { label: "Carrot", value: "carrot", type: "Vegetables" },
  { label: "Broccoli", value: "broccoli", type: "Vegetables" },
  { label: "Spinach", value: "spinach", type: "Vegetables" },
]

export default function ComboboxGroups() {
  const filters = useFilter({ sensitivity: "base" })
  const { collection, filter } = useListCollection({
    initialItems: foods,
    groupBy: (item) => item.type,
    filter: (text, query) => filters().contains(text, query),
  })

  return (
    <Combobox
      collection={collection()}
      onInputValueChange={(e) => filter(e.reason === "input-change" ? e.inputValue : "")}
    >
      <ComboboxInput class="w-[220px]" placeholder="Pick a food" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing found.</ComboboxEmpty>
        <For each={collection().group()}>
          {([type, items]) => (
            <ComboboxGroup>
              <ComboboxLabel>{type}</ComboboxLabel>
              <For each={items}>
                {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
              </For>
            </ComboboxGroup>
          )}
        </For>
      </ComboboxContent>
    </Combobox>
  )
}
