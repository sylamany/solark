import { For } from "solid-js"

import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const frameworks = createListCollection({
  items: [
    { label: "SolidJS", value: "solid" },
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
    { label: "Angular", value: "angular" },
  ],
})

export default function SelectMultiple() {
  return (
    <Select collection={frameworks} multiple defaultValue={["solid", "svelte"]}>
      <SelectTrigger class="w-[220px]" aria-label="Frameworks">
        <SelectValue placeholder="Pick frameworks" />
      </SelectTrigger>
      <SelectContent>
        <For each={frameworks.items}>
          {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
        </For>
      </SelectContent>
    </Select>
  )
}
