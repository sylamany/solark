import { FloatingPanel as FloatingPanelPrimitive } from "@ark-ui/solid/floating-panel"
import { MaximizeIcon, MinimizeIcon, MinusIcon, XIcon } from "lucide-solid"
import { For, mergeProps, splitProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

/**
 * A window you can drag, resize, minimize and maximize, over the page without blocking it.
 * Escape closes it, like a dialog (Ark leaves that off); pass `closeOnEscape={false}` to keep it.
 * With focus on the panel, the arrow keys move it.
 */
function FloatingPanel(props: FloatingPanelPrimitive.RootProps) {
  const merged = mergeProps({ closeOnEscape: true }, props)
  return <FloatingPanelPrimitive.Root data-slot="floating-panel" {...merged} />
}

function FloatingPanelTrigger(props: FloatingPanelPrimitive.TriggerProps) {
  return <FloatingPanelPrimitive.Trigger data-slot="floating-panel-trigger" {...props} />
}

// Ark places each handle and sets its cursor; these give it something to grab.
const RESIZE_AXES = {
  n: "h-1.5",
  s: "h-1.5",
  e: "w-1.5",
  w: "w-1.5",
  ne: "size-3",
  nw: "size-3",
  se: "size-3",
  sw: "size-3",
} as const

/** Resize handles on every edge and corner are built in. */
function FloatingPanelContent(props: FloatingPanelPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <Portal>
      <FloatingPanelPrimitive.Positioner data-slot="floating-panel-positioner" class="z-50">
        <FloatingPanelPrimitive.Content
          data-slot="floating-panel-content"
          class={cn(
            // Not overflow-hidden: the rounded corner would clip the corner resize handles.
            "bg-background text-foreground focus-visible:ring-ring/50 relative flex flex-col rounded-lg border shadow-lg outline-none focus-visible:ring-[3px] data-[stage=maximized]:rounded-none",
            local.class
          )}
          {...others}
        >
          {local.children}
          <For each={Object.entries(RESIZE_AXES) as [keyof typeof RESIZE_AXES, string][]}>
            {([axis, size]) => (
              <FloatingPanelPrimitive.ResizeTrigger
                data-slot="floating-panel-resize"
                axis={axis}
                class={size}
              />
            )}
          </For>
        </FloatingPanelPrimitive.Content>
      </FloatingPanelPrimitive.Positioner>
    </Portal>
  )
}

const CONTROL =
  "text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 flex size-7 items-center justify-center rounded-md outline-none focus-visible:ring-[3px] [&_svg]:size-4"

/** The drag handle. Minimize, maximize, restore and close are built in after the children. */
function FloatingPanelHeader(props: FloatingPanelPrimitive.HeaderProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <FloatingPanelPrimitive.DragTrigger>
      <FloatingPanelPrimitive.Header
        data-slot="floating-panel-header"
        class={cn("flex shrink-0 items-center gap-2 border-b py-1.5 pr-1.5 pl-4 select-none", local.class)}
        {...others}
      >
        <div class="min-w-0 flex-1">{local.children}</div>
        <FloatingPanelPrimitive.Control class="flex items-center gap-0.5">
          <FloatingPanelPrimitive.StageTrigger stage="minimized" class={CONTROL}>
            <MinusIcon />
          </FloatingPanelPrimitive.StageTrigger>
          <FloatingPanelPrimitive.StageTrigger stage="maximized" class={CONTROL}>
            <MaximizeIcon />
          </FloatingPanelPrimitive.StageTrigger>
          <FloatingPanelPrimitive.StageTrigger stage="default" class={CONTROL}>
            <MinimizeIcon />
          </FloatingPanelPrimitive.StageTrigger>
          <FloatingPanelPrimitive.CloseTrigger
            data-slot="floating-panel-close"
            aria-label="Close"
            class={CONTROL}
          >
            <XIcon />
          </FloatingPanelPrimitive.CloseTrigger>
        </FloatingPanelPrimitive.Control>
      </FloatingPanelPrimitive.Header>
    </FloatingPanelPrimitive.DragTrigger>
  )
}

function FloatingPanelTitle(props: FloatingPanelPrimitive.TitleProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <FloatingPanelPrimitive.Title
      data-slot="floating-panel-title"
      class={cn("truncate text-sm font-semibold", local.class)}
      {...others}
    />
  )
}

function FloatingPanelBody(props: FloatingPanelPrimitive.BodyProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <FloatingPanelPrimitive.Body
      data-slot="floating-panel-body"
      class={cn("flex-1 overflow-auto p-4 text-sm", local.class)}
      {...others}
    />
  )
}

export {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
}
