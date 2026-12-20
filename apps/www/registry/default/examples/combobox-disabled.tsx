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

const plans = [
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
  { label: "Team", value: "team" },
  { label: "Enterprise (contact sales)", value: "enterprise", disabled: true },
]

export default function ComboboxDisabled() {
  const filters = useFilter({ sensitivity: "base" })
  const { collection, filter } = useListCollection({
    initialItems: plans,
    filter: (text, query) => filters().contains(text, query),
  })

  return (
    <div class="flex w-[240px] flex-col gap-4">
      <Combobox
        collection={collection()}
        openOnClick
        onInputValueChange={(e) => filter(e.reason === "input-change" ? e.inputValue : "")}
      >
        <ComboboxInput placeholder="Choose a plan" />
        <ComboboxContent>
          <ComboboxEmpty>No plan found.</ComboboxEmpty>
          <For each={collection().items}>
            {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
          </For>
        </ComboboxContent>
      </Combobox>
      <Combobox collection={collection()} disabled defaultValue={["pro"]} defaultInputValue="Pro">
        <ComboboxInput placeholder="Choose a plan" />
        <ComboboxContent>
          <For each={collection().items}>
            {(item) => <ComboboxItem item={item}>{item.label}</ComboboxItem>}
          </For>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
