import { For } from "solid-js"

import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const pageSizes = createListCollection({
  items: [
    { label: "10 / page", value: "10" },
    { label: "25 / page", value: "25" },
    { label: "50 / page", value: "50" },
  ],
})

export default function SelectSizes() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-4">
      <Select collection={pageSizes} defaultValue={["10"]}>
        <SelectTrigger size="sm" aria-label="Rows per page (small)">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <For each={pageSizes.items}>
            {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
          </For>
        </SelectContent>
      </Select>
      <Select collection={pageSizes} defaultValue={["25"]}>
        <SelectTrigger aria-label="Rows per page">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <For each={pageSizes.items}>
            {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
          </For>
        </SelectContent>
      </Select>
      <Select collection={pageSizes} defaultValue={["50"]} disabled>
        <SelectTrigger aria-label="Rows per page (disabled)">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <For each={pageSizes.items}>
            {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
          </For>
        </SelectContent>
      </Select>
    </div>
  )
}
