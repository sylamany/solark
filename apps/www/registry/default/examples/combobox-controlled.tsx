import { createSignal, For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  useFilter,
  useListCollection,
} from "@/registry/default/ui/combobox"

const timezones = [
  { label: "London (GMT)", value: "europe-london" },
  { label: "Paris (CET)", value: "europe-paris" },
  { label: "New York (EST)", value: "america-new-york" },
  { label: "Los Angeles (PST)", value: "america-los-angeles" },
  { label: "Tokyo (JST)", value: "asia-tokyo" },
]

export default function ComboboxControlled() {
  const [value, setValue] = createSignal<string[]>(["europe-paris"])
  const filters = useFilter({ sensitivity: "base" })
  const { collection, filter } = useListCollection({
    initialItems: timezones,
    filter: (text, query) => filters().contains(text, query),
  })

  return (
    <div class="flex w-[240px] flex-col gap-3">
      <Combobox
        collection={collection()}
        value={value()}
        onValueChange={(e) => setValue(e.value)}
        onInputValueChange={(e) => filter(e.reason === "input-change" ? e.inputValue : "")}
      >
        <ComboboxInput placeholder="Select a timezone" />
        <ComboboxContent>
          <ComboboxEmpty>No timezone found.</ComboboxEmpty>
          <For each={collection().items}>
            {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
          </For>
        </ComboboxContent>
      </Combobox>
      <div class="flex items-center justify-between gap-2">
        <p class="text-muted-foreground text-sm">
          Value: <span class="text-foreground font-mono">{value()[0] ?? "none"}</span>
        </p>
        <Button size="sm" variant="outline" onClick={() => setValue([])}>
          Clear
        </Button>
      </div>
    </div>
  )
}
