import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover"

const placements = ["top", "right", "bottom", "left"] as const

export default function PopoverPlacement() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <For each={placements}>
        {(placement) => (
          <Popover positioning={{ placement }}>
            <PopoverTrigger asChild={(props) => <Button variant="outline" class="capitalize" {...props()} />}>
              {placement}
            </PopoverTrigger>
            <PopoverContent class="w-auto text-sm">Opens on the {placement}.</PopoverContent>
          </Popover>
        )}
      </For>
    </div>
  )
}
