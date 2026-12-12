import {
  createListCollection,
  Combobox as ComboboxPrimitive,
  useListCollection,
  type CollectionItem,
} from "@ark-ui/solid/combobox"
import { useFilter } from "@ark-ui/solid/locale"
import { CheckIcon, ChevronDownIcon } from "lucide-solid"
import { splitProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

/**
 * Filtering is the caller's: pass `useListCollection({ filter })` and call `filter` from
 * `onInputValueChange`, only when `reason === "input-change"` (see the demo).
 */
function Combobox<T extends CollectionItem>(props: ComboboxPrimitive.RootProps<T>) {
  return <ComboboxPrimitive.Root data-slot="combobox" {...props} />
}

/** The text field with its open/close trigger, inside Ark's control. */
function ComboboxInput(props: ComboboxPrimitive.InputProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ComboboxPrimitive.Control
      data-slot="combobox-control"
      class={cn("relative w-full", local.class)}
    >
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        class="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex h-9 w-full min-w-0 rounded-md border bg-transparent py-1 pr-9 pl-3 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        {...others}
      />
      <ComboboxPrimitive.Trigger
        data-slot="combobox-trigger"
        class="text-muted-foreground absolute inset-y-0 right-0 flex items-center px-2.5 outline-none disabled:pointer-events-none [&_svg]:transition-transform data-[state=open]:[&_svg]:rotate-180"
      >
        <ChevronDownIcon class="size-4 opacity-50" />
      </ComboboxPrimitive.Trigger>
    </ComboboxPrimitive.Control>
  )
}

function ComboboxContent(props: ComboboxPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <Portal>
      <ComboboxPrimitive.Positioner data-slot="combobox-positioner">
        <ComboboxPrimitive.Content
          data-slot="combobox-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 relative z-50 max-h-(--available-height) min-w-[8rem] min-w-(--reference-width) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md outline-none",
            local.class
          )}
          {...others}
        >
          {local.children}
        </ComboboxPrimitive.Content>
      </ComboboxPrimitive.Positioner>
    </Portal>
  )
}

/** Shown only when the filtered collection is empty. */
function ComboboxEmpty(props: ComboboxPrimitive.EmptyProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      class={cn("text-muted-foreground py-6 text-center text-sm", local.class)}
      {...others}
    />
  )
}

function ComboboxGroup(props: ComboboxPrimitive.ItemGroupProps) {
  return <ComboboxPrimitive.ItemGroup data-slot="combobox-group" {...props} />
}

function ComboboxLabel(props: ComboboxPrimitive.ItemGroupLabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ComboboxPrimitive.ItemGroupLabel
      data-slot="combobox-label"
      class={cn("text-muted-foreground px-2 py-1.5 text-xs", local.class)}
      {...others}
    />
  )
}

function ComboboxItem(props: ComboboxPrimitive.ItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      class={cn(
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        local.class
      )}
      {...others}
    >
      <span class="absolute right-2 flex size-3.5 items-center justify-center">
        <ComboboxPrimitive.ItemIndicator>
          <CheckIcon class="size-4" />
        </ComboboxPrimitive.ItemIndicator>
      </span>
      <ComboboxPrimitive.ItemText>{local.children}</ComboboxPrimitive.ItemText>
    </ComboboxPrimitive.Item>
  )
}

export {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  createListCollection,
  useFilter,
  useListCollection,
}
