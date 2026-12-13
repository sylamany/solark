import { ColorPicker as ColorPickerPrimitive, parseColor } from "@ark-ui/solid/color-picker"
import { PipetteIcon } from "lucide-solid"
import { mergeProps, Show, splitProps, type ComponentProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

/**
 * `defaultValue`/`value` take a Color: `parseColor("#3b82f6")`. Give it a `name` to post in forms.
 * Values are kept as HSL (`hsla(...)` in forms): the hue slider's arrow keys throw on an RGB value.
 */
function ColorPicker(props: ColorPickerPrimitive.RootProps) {
  const merged = mergeProps({ defaultFormat: "hsla" as const }, props)
  const [local, others] = splitProps(merged, ["class", "children"])
  return (
    <ColorPickerPrimitive.Root
      data-slot="color-picker"
      class={cn("flex flex-col gap-2", local.class)}
      {...others}
    >
      {local.children}
      <ColorPickerPrimitive.HiddenInput />
    </ColorPickerPrimitive.Root>
  )
}

function ColorPickerLabel(props: ColorPickerPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ColorPickerPrimitive.Label
      data-slot="color-picker-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...others}
    />
  )
}

/**
 * The checkerboard behind a swatch, so see-through colors read as such. Inset 1px: at a rounded
 * edge the browser blends the layers, and a full-size grid shows as a light fringe.
 */
function Checkerboard() {
  return (
    <span data-slot="color-picker-checkerboard" class="absolute inset-px">
      <ColorPickerPrimitive.TransparencyGrid size="6px" />
    </span>
  )
}

function ValueSwatch(props: { class?: string }) {
  return (
    <span class={cn("relative block overflow-hidden rounded-sm", props.class)}>
      <Checkerboard />
      <ColorPickerPrimitive.ValueSwatch
        data-slot="color-picker-value-swatch"
        // Ark sets position: relative inline; sized to fill, it still paints over the grid.
        class="size-full"
      />
    </span>
  )
}

/** The swatch button that opens the picker, and a hex field. */
function ColorPickerControl(props: ColorPickerPrimitive.ControlProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ColorPickerPrimitive.Control
      data-slot="color-picker-control"
      class={cn("flex w-fit items-center gap-2", local.class)}
      {...others}
    >
      <ColorPickerPrimitive.Trigger
        data-slot="color-picker-trigger"
        class="border-input focus-visible:border-ring focus-visible:ring-ring/50 dark:bg-input/30 flex size-9 shrink-0 items-center justify-center rounded-md border bg-transparent p-1.5 shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ValueSwatch class="size-full" />
      </ColorPickerPrimitive.Trigger>
      <ColorPickerPrimitive.ChannelInput
        data-slot="color-picker-input"
        channel="hex"
        class="border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive dark:bg-input/30 h-9 w-28 min-w-0 rounded-md border bg-transparent px-3 py-1 font-mono text-sm uppercase shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50"
      />
    </ColorPickerPrimitive.Control>
  )
}

function Slider(props: { channel: "hue" | "alpha" }) {
  return (
    <ColorPickerPrimitive.ChannelSlider
      data-slot="color-picker-slider"
      data-channel={props.channel}
      channel={props.channel}
      class="relative h-3 w-full"
    >
      {props.channel === "alpha" && (
        <ColorPickerPrimitive.TransparencyGrid size="6px" class="rounded-full" />
      )}
      <ColorPickerPrimitive.ChannelSliderTrack class="h-3 rounded-full" />
      <ColorPickerPrimitive.ChannelSliderThumb
        data-slot="color-picker-slider-thumb"
        class="focus-visible:ring-ring/50 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm outline-none focus-visible:ring-[3px] top-1/2"
      />
    </ColorPickerPrimitive.ChannelSlider>
  )
}

/** Area, hue and alpha are built in; children (e.g. swatches) go below them. */
function ColorPickerContent(props: ColorPickerPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <Portal>
      <ColorPickerPrimitive.Positioner data-slot="color-picker-positioner">
        <ColorPickerPrimitive.Content
          data-slot="color-picker-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 relative z-50 flex w-64 flex-col gap-3 rounded-md border p-3 shadow-md outline-none",
            local.class
          )}
          {...others}
        >
          <ColorPickerPrimitive.Area
            data-slot="color-picker-area"
            class="relative h-36 w-full overflow-hidden rounded-sm"
          >
            <ColorPickerPrimitive.AreaBackground class="size-full" />
            <ColorPickerPrimitive.AreaThumb
              data-slot="color-picker-area-thumb"
              class="focus-visible:ring-ring/50 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm outline-none focus-visible:ring-[3px]"
            />
          </ColorPickerPrimitive.Area>
          <div class="flex items-center gap-3">
            {/* Only Chromium has the EyeDropper API; elsewhere Ark's button would do nothing. */}
            <Show when={typeof window !== "undefined" && "EyeDropper" in window}>
              <ColorPickerPrimitive.EyeDropperTrigger
                data-slot="color-picker-eye-dropper"
                class="hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-md outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50"
              >
                <PipetteIcon class="size-4" />
              </ColorPickerPrimitive.EyeDropperTrigger>
            </Show>
            <div class="flex flex-1 flex-col gap-3">
              <Slider channel="hue" />
              <Slider channel="alpha" />
            </div>
          </div>
          {local.children}
        </ColorPickerPrimitive.Content>
      </ColorPickerPrimitive.Positioner>
    </Portal>
  )
}

function ColorPickerSwatchGroup(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ColorPickerPrimitive.SwatchGroup
      data-slot="color-picker-swatch-group"
      class={cn("flex flex-wrap gap-2", local.class)}
      {...others}
    />
  )
}

function ColorPickerSwatch(props: ColorPickerPrimitive.SwatchTriggerProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ColorPickerPrimitive.SwatchTrigger
      data-slot="color-picker-swatch"
      class={cn(
        "focus-visible:ring-ring/50 data-[state=checked]:ring-ring relative size-6 overflow-hidden rounded-sm shadow-xs outline-none focus-visible:ring-[3px] data-[state=checked]:ring-2 data-[state=checked]:ring-offset-2 ring-offset-popover",
        local.class
      )}
      {...others}
    >
      <Checkerboard />
      <ColorPickerPrimitive.Swatch data-slot="color-picker-swatch-color" value={others.value} class="size-full" />
    </ColorPickerPrimitive.SwatchTrigger>
  )
}

export {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  ColorPickerSwatch,
  ColorPickerSwatchGroup,
  parseColor,
}
