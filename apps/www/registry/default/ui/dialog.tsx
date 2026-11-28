import { Dialog as DialogPrimitive } from "@ark-ui/solid/dialog"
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

function Dialog(props: DialogPrimitive.RootProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger(props: DialogPrimitive.TriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(props: ParentProps<{ mount?: Node }>) {
  return <Portal mount={props.mount}>{props.children}</Portal>
}

function DialogClose(props: DialogPrimitive.CloseTriggerProps) {
  return <DialogPrimitive.CloseTrigger data-slot="dialog-close" {...props} />
}

function DialogOverlay(props: DialogPrimitive.BackdropProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      class={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        local.class
      )}
      {...others}
    />
  )
}

type DialogContentProps = DialogPrimitive.ContentProps & {
  showCloseButton?: boolean
}

function DialogContent(props: DialogContentProps) {
  const merged = mergeProps({ showCloseButton: true }, props)
  const [local, others] = splitProps(merged, [
    "class",
    "children",
    "showCloseButton",
  ])
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Positioner
        data-slot="dialog-positioner"
        class="fixed inset-0 z-50 flex items-center justify-center"
      >
        <DialogPrimitive.Content
          data-slot="dialog-content"
          class={cn(
            "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 relative grid w-full max-w-[calc(100%-2rem)] gap-4 rounded-lg border p-6 shadow-lg duration-200 outline-none sm:max-w-lg",
            local.class
          )}
          {...others}
        >
          {local.children}
          <Show when={local.showCloseButton}>
            <DialogPrimitive.CloseTrigger
              data-slot="dialog-close"
              class="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            >
              <XIcon />
              <span class="sr-only">Close</span>
            </DialogPrimitive.CloseTrigger>
          </Show>
        </DialogPrimitive.Content>
      </DialogPrimitive.Positioner>
    </DialogPortal>
  )
}

function DialogHeader(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="dialog-header"
      class={cn("flex flex-col gap-2 text-center sm:text-left", local.class)}
      {...others}
    />
  )
}

function DialogFooter(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="dialog-footer"
      class={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        local.class
      )}
      {...others}
    />
  )
}

function DialogTitle(props: DialogPrimitive.TitleProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      class={cn("text-lg leading-none font-semibold", local.class)}
      {...others}
    />
  )
}

function DialogDescription(props: DialogPrimitive.DescriptionProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      class={cn("text-muted-foreground text-sm", local.class)}
      {...others}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
export type { DialogContentProps }
