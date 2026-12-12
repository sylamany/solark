import { For } from "solid-js"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  useFilter,
  useListCollection,
} from "@/registry/default/ui/combobox"

const frameworks = [
  { label: "SolidStart", value: "solidstart" },
  { label: "Astro", value: "astro" },
  { label: "Vinxi", value: "vinxi" },
  { label: "Vite", value: "vite" },
  { label: "Tauri", value: "tauri" },
]

export default function ComboboxDemo() {
  const filters = useFilter({ sensitivity: "base" })
  const { collection, filter } = useListCollection({
    initialItems: frameworks,
    filter: (text, query) => filters().contains(text, query),
  })

  return (
    <Combobox
      collection={collection()}
      // Filter only on typing: a pick also sets the text, and should not narrow the list.
      onInputValueChange={(e) => filter(e.reason === "input-change" ? e.inputValue : "")}
    >
      <ComboboxInput class="w-[200px]" placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No framework found.</ComboboxEmpty>
        <For each={collection().items}>
          {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
        </For>
      </ComboboxContent>
    </Combobox>
  )
}
