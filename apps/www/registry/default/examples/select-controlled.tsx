import { createSignal, For } from "solid-js"

import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const themes = createListCollection({
  items: [
    { label: "Light", value: "light" },
    { label: "Dark", value: "dark" },
    { label: "System", value: "system" },
  ],
})

export default function SelectControlled() {
  const [value, setValue] = createSignal(["system"])
  return (
    <div class="flex flex-col items-center gap-3">
      <Select
        collection={themes}
        value={value()}
        onValueChange={(details) => setValue(details.value)}
      >
        <SelectTrigger class="w-[180px]" aria-label="Theme">
          <SelectValue placeholder="Theme" />
        </SelectTrigger>
        <SelectContent>
          <For each={themes.items}>
            {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
          </For>
        </SelectContent>
      </Select>
      <p class="text-muted-foreground text-sm">
        value: <span class="text-foreground font-mono">{JSON.stringify(value())}</span>
      </p>
    </div>
  )
}
