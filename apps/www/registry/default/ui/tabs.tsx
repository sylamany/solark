import { Tabs as TabsPrimitive } from "@ark-ui/solid/tabs"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Tabs(props: TabsPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      class={cn("flex flex-col gap-2", local.class)}
      {...others}
    />
  )
}

function TabsList(props: TabsPrimitive.ListProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      class={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        local.class
      )}
      {...others}
    />
  )
}

function TabsTrigger(props: TabsPrimitive.TriggerProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      class={cn(
        "data-selected:bg-background dark:data-selected:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-selected:border-input dark:data-selected:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-selected:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        local.class
      )}
      {...others}
    />
  )
}

function TabsContent(props: TabsPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      class={cn("flex-1 outline-none", local.class)}
      {...others}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
