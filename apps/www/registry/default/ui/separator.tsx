import { ark, type HTMLArkProps } from "@ark-ui/solid/factory"
import { merge, omit } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

type SeparatorProps = HTMLArkProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
}

function Separator(props: SeparatorProps) {
  const merged = merge(
    { orientation: "horizontal" as const, decorative: true },
    props
  )
  const others = omit(merged, "class", "orientation", "decorative")
  return (
    <ark.div
      data-slot="separator"
      data-orientation={merged.orientation}
      role={merged.decorative ? "none" : "separator"}
      aria-orientation={merged.decorative ? undefined : merged.orientation}
      class={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        merged.class
      )}
      {...others}
    />
  )
}

export { Separator }
export type { SeparatorProps }
