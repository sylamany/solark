import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/solid/scroll-area"
import { omit } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function ScrollArea(props: ScrollAreaPrimitive.RootProps) {
  const others = omit(props, "class", "children")
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      class={cn("relative", props.class)}
      {...others}
    >
      <ScrollAreaPrimitive.Context>
        {(scrollArea) => (
          <ScrollAreaPrimitive.Viewport
            data-slot="scroll-area-viewport"
            // Ark only makes it focusable when both axes overflow; keyboard users need either.
            tabindex={scrollArea().hasOverflowX || scrollArea().hasOverflowY ? 0 : undefined}
            class="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none [scrollbar-width:none] focus-visible:ring-[3px] focus-visible:outline-1 [&::-webkit-scrollbar]:hidden"
          >
            <ScrollAreaPrimitive.Content data-slot="scroll-area-content">
              {props.children}
            </ScrollAreaPrimitive.Content>
          </ScrollAreaPrimitive.Viewport>
        )}
      </ScrollAreaPrimitive.Context>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" />
    </ScrollAreaPrimitive.Root>
  )
}

/** The vertical bar is built in; add `<ScrollBar orientation="horizontal" />` to scroll sideways. */
function ScrollBar(props: ScrollAreaPrimitive.ScrollbarProps) {
  const others = omit(props, "class")
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      class={cn(
        // Invisible rather than hidden: Ark measures the bar to size its thumb.
        "flex p-px data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:not-data-overflow-x:invisible data-[orientation=vertical]:w-2.5 data-[orientation=vertical]:not-data-overflow-y:invisible",
        props.class
      )}
      {...others}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        class="bg-border flex-1 rounded-full"
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
