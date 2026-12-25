import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip"

const placements = ["top", "right", "bottom", "left"] as const

export default function TooltipPlacement() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <For each={placements}>
        {(placement) => (
          <Tooltip positioning={{ placement }}>
            <TooltipTrigger asChild={(props) => <Button variant="outline" class="capitalize" {...props()} />}>
              {placement}
            </TooltipTrigger>
            <TooltipContent>Tooltip on the {placement}</TooltipContent>
          </Tooltip>
        )}
      </For>
    </div>
  )
}
