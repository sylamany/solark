import { Popover as PopoverPrimitive } from "@ark-ui/solid/popover"
import { splitProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

function Popover(props: PopoverPrimitive.RootProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger(props: PopoverPrimitive.TriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent(props: PopoverPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <Portal>
      <PopoverPrimitive.Positioner data-slot="popover-positioner">
        <PopoverPrimitive.Content
          data-slot="popover-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md outline-hidden",
            local.class
          )}
          {...others}
        />
      </PopoverPrimitive.Positioner>
    </Portal>
  )
}

function PopoverAnchor(props: PopoverPrimitive.AnchorProps) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverClose(props: PopoverPrimitive.CloseTriggerProps) {
  return <PopoverPrimitive.CloseTrigger data-slot="popover-close" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor, PopoverClose }
