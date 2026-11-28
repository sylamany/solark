import {
  createListCollection,
  Select as SelectPrimitive,
  type CollectionItem,
} from "@ark-ui/solid/select"
import { CheckIcon, ChevronDownIcon } from "lucide-solid"
import { mergeProps, splitProps, type ComponentProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

function Select<T extends CollectionItem>(props: SelectPrimitive.RootProps<T>) {
  const [local, others] = splitProps(props, ["children"])
  return (
    <SelectPrimitive.Root data-slot="select" {...others}>
      {local.children}
      <SelectPrimitive.HiddenSelect />
    </SelectPrimitive.Root>
  )
}

function SelectGroup(props: SelectPrimitive.ItemGroupProps) {
  return <SelectPrimitive.ItemGroup data-slot="select-group" {...props} />
}

function SelectValue(props: SelectPrimitive.ValueTextProps) {
  return <SelectPrimitive.ValueText data-slot="select-value" {...props} />
}

type SelectTriggerProps = SelectPrimitive.TriggerProps & {
  size?: "sm" | "default"
}

function SelectTrigger(props: SelectTriggerProps) {
  const merged = mergeProps({ size: "default" as const }, props)
  const [local, others] = splitProps(merged, ["class", "size", "children"])
  return (
    <SelectPrimitive.Control data-slot="select-control">
      <SelectPrimitive.Trigger
        data-slot="select-trigger"
        data-size={local.size}
        class={cn(
          "border-input data-placeholder-shown:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          local.class
        )}
        {...others}
      >
        {local.children}
        <SelectPrimitive.Indicator class="transition-transform data-[state=open]:rotate-180">
          <ChevronDownIcon class="size-4 opacity-50" />
        </SelectPrimitive.Indicator>
      </SelectPrimitive.Trigger>
    </SelectPrimitive.Control>
  )
}

function SelectContent(props: SelectPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <Portal>
      <SelectPrimitive.Positioner data-slot="select-positioner">
        <SelectPrimitive.Content
          data-slot="select-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 relative z-50 max-h-(--available-height) min-w-[8rem] min-w-(--reference-width) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md outline-none",
            local.class
          )}
          {...others}
        >
          {local.children}
        </SelectPrimitive.Content>
      </SelectPrimitive.Positioner>
    </Portal>
  )
}

function SelectLabel(props: SelectPrimitive.ItemGroupLabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SelectPrimitive.ItemGroupLabel
      data-slot="select-label"
      class={cn("text-muted-foreground px-2 py-1.5 text-xs", local.class)}
      {...others}
    />
  )
}

function SelectItem(props: SelectPrimitive.ItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      class={cn(
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        local.class
      )}
      {...others}
    >
      <span class="absolute right-2 flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon class="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{local.children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="select-separator"
      role="separator"
      class={cn("bg-border pointer-events-none -mx-1 my-1 h-px", local.class)}
      {...others}
    />
  )
}

export {
  createListCollection,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
export type { SelectTriggerProps }
