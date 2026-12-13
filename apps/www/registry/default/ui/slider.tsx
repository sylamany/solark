import { Slider as SliderPrimitive } from "@ark-ui/solid/slider"
import { Index, splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

/**
 * One thumb per value: `defaultValue={[50]}`, or `[20, 80]` for a range. Children (a `SliderLabel`,
 * a `SliderValue`) go above the track. With no visible label, name the thumbs with `aria-label`.
 */
function Slider(props: SliderPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      class={cn(
        "flex w-full flex-col gap-3 data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-fit",
        local.class
      )}
      {...others}
    >
      {local.children}
      <SliderPrimitive.Control
        data-slot="slider-control"
        class="relative flex flex-1 touch-none items-center select-none data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          class="bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        >
          <SliderPrimitive.Range
            data-slot="slider-range"
            class="bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          />
        </SliderPrimitive.Track>
        <SliderPrimitive.Context>
          {(api) => (
            <Index each={api().value}>
              {(_, index) => (
                <SliderPrimitive.Thumb
                  data-slot="slider-thumb"
                  index={index}
                  class="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] outline-none hover:ring-4 focus-visible:ring-4 data-disabled:pointer-events-none"
                >
                  <SliderPrimitive.HiddenInput />
                </SliderPrimitive.Thumb>
              )}
            </Index>
          )}
        </SliderPrimitive.Context>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

/** Names the thumbs for screen readers (`aria-labelledby`). */
function SliderLabel(props: SliderPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...others}
    />
  )
}

/** The current value, or "20 - 80" for a range. */
function SliderValue(props: SliderPrimitive.ValueTextProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SliderPrimitive.ValueText
      data-slot="slider-value"
      class={cn("text-muted-foreground text-sm tabular-nums", local.class)}
      {...others}
    />
  )
}

export { Slider, SliderLabel, SliderValue }
