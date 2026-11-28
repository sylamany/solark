import { Tooltip as TooltipPrimitive } from "@ark-ui/solid/tooltip"
import { mergeProps, splitProps, type JSX } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

function Tooltip(props: TooltipPrimitive.RootProps) {
  const merged = mergeProps({ openDelay: 0, closeDelay: 0 }, props)
  return <TooltipPrimitive.Root data-slot="tooltip" {...merged} />
}

function TooltipTrigger(props: TooltipPrimitive.TriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent(props: TooltipPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <Portal>
      <TooltipPrimitive.Positioner data-slot="tooltip-positioner">
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          class={cn(
            "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance",
            local.class
          )}
          {...others}
        >
          <TooltipPrimitive.Arrow
            style={
              {
                "--arrow-size": "8px",
                "--arrow-background": "var(--color-primary)",
              } as JSX.CSSProperties
            }
          >
            <TooltipPrimitive.ArrowTip />
          </TooltipPrimitive.Arrow>
          {local.children}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Positioner>
    </Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent }
