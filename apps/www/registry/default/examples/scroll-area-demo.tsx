import { For } from "solid-js"

import { ScrollArea } from "@/registry/default/ui/scroll-area"

const tags = Array.from({ length: 50 }, (_, i) => `v1.2.0-beta.${50 - i}`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea class="h-72 w-48 rounded-md border">
      <div class="p-4">
        <h4 class="mb-4 text-sm leading-none font-medium">Tags</h4>
        <For each={tags}>
          {(tag) => <div class="border-b py-2 text-sm">{tag}</div>}
        </For>
      </div>
    </ScrollArea>
  )
}
