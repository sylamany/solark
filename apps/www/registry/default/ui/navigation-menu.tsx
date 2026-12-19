import { NavigationMenu as NavigationMenuPrimitive } from "@ark-ui/solid/navigation-menu"
import { ChevronDownIcon } from "lucide-solid"
import { mergeProps, Show, splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

type NavigationMenuProps = NavigationMenuPrimitive.RootProps & {
  /** Show every item's content in one shared panel under the list (default). Off: each opens under its own trigger. */
  viewport?: boolean
}

function NavigationMenu(props: NavigationMenuProps) {
  const merged = mergeProps({ viewport: true }, props)
  const [local, others] = splitProps(merged, ["class", "children", "viewport"])
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={local.viewport}
      class={cn("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", local.class)}
      {...others}
    >
      {local.children}
      <Show when={local.viewport}>
        <NavigationMenuViewport />
      </Show>
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList(props: NavigationMenuPrimitive.ListProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      class={cn("group flex flex-1 list-none items-center justify-center gap-1", local.class)}
      {...others}
    />
  )
}

function NavigationMenuItem(props: NavigationMenuPrimitive.ItemProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      class={cn("relative", local.class)}
      {...others}
    />
  )
}

// tersedev: plain string, not cva: there are no variants
const navigationMenuTriggerStyle = () =>
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground data-[state=open]:hover:bg-accent data-[state=open]:focus:bg-accent data-current:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1"

function NavigationMenuTrigger(props: NavigationMenuPrimitive.TriggerProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      class={cn(navigationMenuTriggerStyle(), local.class)}
      {...others}
    >
      {local.children}{" "}
      <ChevronDownIcon
        class="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent(props: NavigationMenuPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      class={cn(
        // In the viewport: sized by its own content, which the viewport measures and takes on.
        "top-0 left-0 w-max p-2 pr-2.5 group-data-[viewport=true]/navigation-menu:absolute",
        // Without the viewport: a popup under its own trigger.
        "group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 group-data-[viewport=false]/navigation-menu:absolute group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:z-50 group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow",
        "**:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        local.class
      )}
      {...others}
    />
  )
}

function NavigationMenuViewport(props: NavigationMenuPrimitive.ViewportProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <NavigationMenuPrimitive.ViewportPositioner
      data-slot="navigation-menu-viewport-positioner"
      align="start"
      class="absolute top-full left-0 isolate z-50"
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        class={cn(
          // zag measures the open content and places it under its trigger through these variables.
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-(--viewport-height) w-(--viewport-width) origin-top-left translate-x-(--viewport-x) overflow-hidden rounded-md border shadow transition-[width,height,translate] duration-200",
          local.class
        )}
        {...others}
      />
    </NavigationMenuPrimitive.ViewportPositioner>
  )
}

function NavigationMenuLink(props: NavigationMenuPrimitive.LinkProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      class={cn(
        "data-current:bg-accent/50 data-current:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4",
        local.class
      )}
      {...others}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
export type { NavigationMenuProps }
