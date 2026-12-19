import { Menu as MenuPrimitive } from "@ark-ui/solid/menu"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-solid"
import { mergeProps, splitProps, type ComponentProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

function Menu(props: MenuPrimitive.RootProps) {
  return <MenuPrimitive.Root data-slot="menu" {...props} />
}

function MenuTrigger(props: MenuPrimitive.TriggerProps) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />
}

function MenuContent(props: MenuPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <Portal>
      <MenuPrimitive.Positioner data-slot="menu-positioner">
        <MenuPrimitive.Content
          data-slot="menu-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 z-50 max-h-(--available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md outline-hidden",
            local.class
          )}
          {...others}
        />
      </MenuPrimitive.Positioner>
    </Portal>
  )
}

function MenuGroup(props: MenuPrimitive.ItemGroupProps) {
  return <MenuPrimitive.ItemGroup data-slot="menu-group" {...props} />
}

const itemClass =
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

type MenuItemProps = MenuPrimitive.ItemProps & {
  inset?: boolean
  variant?: "default" | "destructive"
}

function MenuItem(props: MenuItemProps) {
  const merged = mergeProps({ variant: "default" as const }, props)
  const [local, others] = splitProps(merged, ["class", "inset", "variant"])
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      data-inset={local.inset || undefined}
      data-variant={local.variant}
      class={cn(
        itemClass,
        "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 dark:data-[variant=destructive]:data-highlighted:bg-destructive/20 data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive px-2 py-1.5 data-inset:pl-8",
        local.class
      )}
      {...others}
    />
  )
}

function MenuCheckboxItem(props: MenuPrimitive.CheckboxItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      class={cn(itemClass, "py-1.5 pr-2 pl-8", local.class)}
      {...others}
    >
      <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <CheckIcon class="size-4" />
        </MenuPrimitive.ItemIndicator>
      </span>
      <MenuPrimitive.ItemText>{local.children}</MenuPrimitive.ItemText>
    </MenuPrimitive.CheckboxItem>
  )
}

function MenuRadioGroup(props: MenuPrimitive.RadioItemGroupProps) {
  return <MenuPrimitive.RadioItemGroup data-slot="menu-radio-group" {...props} />
}

function MenuRadioItem(props: MenuPrimitive.RadioItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      class={cn(itemClass, "py-1.5 pr-2 pl-8", local.class)}
      {...others}
    >
      <span class="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenuPrimitive.ItemIndicator>
          <CircleIcon class="size-2 fill-current" />
        </MenuPrimitive.ItemIndicator>
      </span>
      <MenuPrimitive.ItemText>{local.children}</MenuPrimitive.ItemText>
    </MenuPrimitive.RadioItem>
  )
}

// tersedev: plain div, not Ark's ItemGroupLabel, so it works outside a MenuGroup
type MenuLabelProps = ComponentProps<"div"> & { inset?: boolean }

function MenuLabel(props: MenuLabelProps) {
  const [local, others] = splitProps(props, ["class", "inset"])
  return (
    <div
      data-slot="menu-label"
      data-inset={local.inset || undefined}
      class={cn("px-2 py-1.5 text-sm font-medium data-inset:pl-8", local.class)}
      {...others}
    />
  )
}

function MenuSeparator(props: MenuPrimitive.SeparatorProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      class={cn("bg-border -mx-1 my-1 h-px border-0", local.class)}
      {...others}
    />
  )
}

function MenuShortcut(props: ComponentProps<"span">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <span
      data-slot="menu-shortcut"
      class={cn("text-muted-foreground ml-auto text-xs tracking-widest", local.class)}
      {...others}
    />
  )
}

/** A nested menu: put a MenuSubTrigger and a MenuContent inside. */
function MenuSub(props: MenuPrimitive.RootProps) {
  return <MenuPrimitive.Root data-slot="menu-sub" {...props} />
}

type MenuSubTriggerProps = MenuPrimitive.TriggerItemProps & { inset?: boolean }

function MenuSubTrigger(props: MenuSubTriggerProps) {
  const [local, others] = splitProps(props, ["class", "inset", "children"])
  return (
    <MenuPrimitive.TriggerItem
      data-slot="menu-sub-trigger"
      data-inset={local.inset || undefined}
      class={cn(itemClass, "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground px-2 py-1.5 data-inset:pl-8", local.class)}
      {...others}
    >
      {local.children}
      <ChevronRightIcon class="ml-auto size-4" />
    </MenuPrimitive.TriggerItem>
  )
}

export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuTrigger,
}
export type { MenuItemProps, MenuLabelProps, MenuSubTriggerProps }
