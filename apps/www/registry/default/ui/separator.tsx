import { ark, type HTMLArkProps } from "@ark-ui/solid/factory"
import { mergeProps, splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

type SeparatorProps = HTMLArkProps<"div"> & {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
}

function Separator(props: SeparatorProps) {
  const merged = mergeProps(
    { orientation: "horizontal" as const, decorative: true },
    props
  )
  const [local, others] = splitProps(merged, [
    "class",
    "orientation",
    "decorative",
  ])
  return (
    <ark.div
      data-slot="separator"
      data-orientation={local.orientation}
      role={local.decorative ? "none" : "separator"}
      aria-orientation={local.decorative ? undefined : local.orientation}
      class={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        local.class
      )}
      {...others}
    />
  )
}

export { Separator }
export type { SeparatorProps }
