import { createSignal, For, Show } from "solid-js"

import { Badge } from "@/registry/default/ui/badge"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  useFilter,
  useListCollection,
} from "@/registry/default/ui/combobox"

const skills = [
  { label: "TypeScript", value: "ts" },
  { label: "SolidJS", value: "solid" },
  { label: "Tailwind CSS", value: "tailwind" },
  { label: "Node.js", value: "node" },
  { label: "Rust", value: "rust" },
  { label: "Go", value: "go" },
]

export default function ComboboxMultiple() {
  const [value, setValue] = createSignal<string[]>(["solid"])
  const filters = useFilter({ sensitivity: "base" })
  const { collection, filter } = useListCollection({
    initialItems: skills,
    filter: (text, query) => filters().contains(text, query),
  })
  const label = (v: string) => skills.find((s) => s.value === v)?.label ?? v

  return (
    <div class="flex w-[260px] flex-col gap-3">
      <Combobox
        multiple
        closeOnSelect={false}
        selectionBehavior="clear"
        collection={collection()}
        value={value()}
        onValueChange={(e) => setValue(e.value)}
        onInputValueChange={(e) => filter(e.reason === "input-change" ? e.inputValue : "")}
      >
        <ComboboxInput placeholder="Add skills" />
        <ComboboxContent>
          <ComboboxEmpty>No skill found.</ComboboxEmpty>
          <For each={collection().items}>
            {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
          </For>
        </ComboboxContent>
      </Combobox>
      <Show
        when={value().length > 0}
        fallback={<p class="text-muted-foreground text-sm">No skills selected.</p>}
      >
        <div class="flex flex-wrap gap-1.5">
          <For each={value()}>{(v) => <Badge variant="secondary">{label(v)}</Badge>}</For>
        </div>
      </Show>
    </div>
  )
}
