import { Progress as ProgressPrimitive } from "@ark-ui/solid/progress"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Progress(props: ProgressPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ProgressPrimitive.Root data-slot="progress" class={cn("w-full", local.class)} {...others}>
      <ProgressPrimitive.Track
        data-slot="progress-track"
        class="bg-primary/20 relative h-2 w-full overflow-hidden rounded-full"
      >
        <ProgressPrimitive.Range
          data-slot="progress-indicator"
          class="bg-primary h-full transition-[width] duration-500 ease-out"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}

export { Progress }
