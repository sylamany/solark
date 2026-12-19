import { SignaturePad as SignaturePadPrimitive } from "@ark-ui/solid/signature-pad"
import { EraserIcon } from "lucide-solid"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

/**
 * A box to draw a signature in, with a clear button once something is drawn. Children (a
 * `SignaturePadLabel`) go above the box. Read the strokes with `onDrawEnd`: its `paths` are SVG
 * path strings and `getDataUrl("image/png")` turns them into an image.
 */
function SignaturePad(props: SignaturePadPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <SignaturePadPrimitive.Root
      data-slot="signature-pad"
      class={cn("flex w-full flex-col gap-2 data-disabled:opacity-50", local.class)}
      {...others}
    >
      {local.children}
      <SignaturePadPrimitive.Control
        data-slot="signature-pad-control"
        class="border-input focus-visible:border-ring focus-visible:ring-ring/50 dark:bg-input/30 h-40 w-full cursor-crosshair rounded-md border bg-transparent shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] data-disabled:cursor-not-allowed"
      >
        {/* The stroke colour follows the theme unless `drawing.fill` sets one. */}
        <SignaturePadPrimitive.Segment data-slot="signature-pad-segment" class="fill-foreground" />
        <SignaturePadPrimitive.Guide
          data-slot="signature-pad-guide"
          class="border-muted-foreground/40 pointer-events-none absolute inset-x-6 bottom-10 border-b border-dashed"
        />
        <SignaturePadPrimitive.ClearTrigger
          data-slot="signature-pad-clear"
          class="text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-md outline-none focus-visible:ring-[3px] [&_svg]:size-4"
        >
          <EraserIcon />
        </SignaturePadPrimitive.ClearTrigger>
      </SignaturePadPrimitive.Control>
    </SignaturePadPrimitive.Root>
  )
}

/** Names the pad for screen readers; clicking it focuses the pad. */
function SignaturePadLabel(props: SignaturePadPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SignaturePadPrimitive.Label
      data-slot="signature-pad-label"
      class={cn("text-sm leading-none font-medium select-none data-disabled:opacity-50", local.class)}
      {...others}
    />
  )
}

export { SignaturePad, SignaturePadLabel }
