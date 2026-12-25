import { createToaster, Toast, Toaster as ToasterPrimitive } from "@ark-ui/solid/toast"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  Loader2Icon,
  TriangleAlertIcon,
  XIcon,
} from "@lucide/solid"
import { Show, type Component } from "solid-js"
import { Dynamic, Portal } from "@solidjs/web"

import { cn } from "@/registry/default/lib/utils"

/** Call `toaster.create({ title, description })` anywhere; render <Toaster /> once in your app. */
const toaster = createToaster({ placement: "bottom-end", overlap: true, gap: 16 })

/**
 * An icon per toast type. "info" is Ark's default type (plain `toaster.create()` uses it), so it
 * stays neutral with no icon.
 */
const typeIcons: Record<string, Component<{ class?: string }>> = {
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  error: CircleAlertIcon,
  loading: Loader2Icon,
}

function Toaster(props: { class?: string }) {
  return (
    <Portal>
      <ToasterPrimitive toaster={toaster} data-slot="toaster">
        {(toast) => (
          <Toast.Root
            data-slot="toast"
            class={cn(
              "bg-background text-foreground flex w-[356px] max-w-[calc(100vw-2rem)] items-start gap-3 rounded-lg border p-4 shadow-lg",
              // per-type colours: the icon and title follow the type, the description stays muted
              "data-[type=success]:text-emerald-600 dark:data-[type=success]:text-emerald-400 data-[type=warning]:text-amber-600 dark:data-[type=warning]:text-amber-400 data-[type=error]:text-destructive",
              // Ark's stacking/animation drives these CSS variables
              "z-(--z-index) h-(--height) translate-x-(--x) translate-y-(--y) scale-(--scale) opacity-(--opacity) transition-[translate,scale,opacity,height] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:duration-200",
              props.class
            )}
          >
            <Show when={typeIcons[toast().type ?? ""]}>
              {(icon) => (
                <Dynamic
                  component={icon()}
                  data-slot="toast-icon"
                  class={cn("mt-0.5 size-4 shrink-0", toast().type === "loading" && "animate-spin")}
                />
              )}
            </Show>
            <div class="grid flex-1 gap-1">
              <Show when={toast().title}>
                <Toast.Title data-slot="toast-title" class="text-sm font-semibold">
                  {toast().title}
                </Toast.Title>
              </Show>
              <Show when={toast().description}>
                <Toast.Description
                  data-slot="toast-description"
                  class="text-muted-foreground text-sm"
                >
                  {toast().description}
                </Toast.Description>
              </Show>
            </div>
            <Show when={toast().action}>
              {(action) => (
                <Toast.ActionTrigger
                  data-slot="toast-action"
                  class="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 inline-flex h-8 shrink-0 items-center rounded-md px-3 text-sm font-medium outline-none focus-visible:ring-[3px]"
                >
                  {action().label}
                </Toast.ActionTrigger>
              )}
            </Show>
            <Toast.CloseTrigger
              data-slot="toast-close"
              class="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 shrink-0 rounded-xs opacity-70 outline-none hover:opacity-100 focus-visible:ring-[3px] [&_svg]:size-4"
            >
              <XIcon />
              <span class="sr-only">Close</span>
            </Toast.CloseTrigger>
          </Toast.Root>
        )}
      </ToasterPrimitive>
    </Portal>
  )
}

export { Toaster, toaster }
