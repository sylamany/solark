import { Dialog as SheetPrimitive } from "@ark-ui/solid/dialog"
import { XIcon } from "lucide-solid"
import {
  mergeProps,
  Show,
  splitProps,
  type ComponentProps,
  type ParentProps,
} from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

function Sheet(props: SheetPrimitive.RootProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger(props: SheetPrimitive.TriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetPortal(props: ParentProps<{ mount?: Node }>) {
  return <Portal mount={props.mount}>{props.children}</Portal>
}

function SheetClose(props: SheetPrimitive.CloseTriggerProps) {
  return <SheetPrimitive.CloseTrigger data-slot="sheet-close" {...props} />
}

function SheetOverlay(props: SheetPrimitive.BackdropProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      class={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        local.class
      )}
      {...others}
    />
  )
}

type SheetSide = "top" | "right" | "bottom" | "left"

const sideClasses: Record<SheetSide, string> = {
  top: "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
  right:
    "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  bottom:
    "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
  left: "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
}

type SheetContentProps = SheetPrimitive.ContentProps & {
  side?: SheetSide
  showCloseButton?: boolean
}

function SheetContent(props: SheetContentProps) {
  const merged = mergeProps({ side: "right" as SheetSide, showCloseButton: true }, props)
  const [local, others] = splitProps(merged, [
    "class",
    "children",
    "side",
    "showCloseButton",
  ])
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Positioner data-slot="sheet-positioner" class="fixed inset-0 z-50">
        <SheetPrimitive.Content
          data-slot="sheet-content"
          data-side={local.side}
          class={cn(
            "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out outline-none data-[state=closed]:duration-300 data-[state=open]:duration-500",
            sideClasses[local.side],
            local.class
          )}
          {...others}
        >
          {local.children}
          <Show when={local.showCloseButton}>
            <SheetPrimitive.CloseTrigger
              data-slot="sheet-close"
              class="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            >
              <XIcon />
              <span class="sr-only">Close</span>
            </SheetPrimitive.CloseTrigger>
          </Show>
        </SheetPrimitive.Content>
      </SheetPrimitive.Positioner>
    </SheetPortal>
  )
}

function SheetHeader(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sheet-header"
      class={cn("flex flex-col gap-1.5 p-4", local.class)}
      {...others}
    />
  )
}

function SheetFooter(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sheet-footer"
      class={cn("mt-auto flex flex-col gap-2 p-4", local.class)}
      {...others}
    />
  )
}

function SheetTitle(props: SheetPrimitive.TitleProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      class={cn("text-foreground font-semibold", local.class)}
      {...others}
    />
  )
}

function SheetDescription(props: SheetPrimitive.DescriptionProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      class={cn("text-muted-foreground text-sm", local.class)}
      {...others}
    />
  )
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
}
export type { SheetContentProps, SheetSide }
