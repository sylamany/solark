import { Accordion as AccordionPrimitive } from "@ark-ui/solid/accordion"
import { ChevronDownIcon } from "lucide-solid"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Accordion(props: AccordionPrimitive.RootProps) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem(props: AccordionPrimitive.ItemProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      class={cn("border-b last:border-b-0", local.class)}
      {...others}
    />
  )
}

function AccordionTrigger(props: AccordionPrimitive.ItemTriggerProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <h3 class="flex">
      <AccordionPrimitive.ItemTrigger
        data-slot="accordion-trigger"
        class={cn(
          "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50",
          local.class
        )}
        {...others}
      >
        {local.children}
        <AccordionPrimitive.ItemIndicator class="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 data-[state=open]:rotate-180">
          <ChevronDownIcon class="size-4" />
        </AccordionPrimitive.ItemIndicator>
      </AccordionPrimitive.ItemTrigger>
    </h3>
  )
}

function AccordionContent(props: AccordionPrimitive.ItemContentProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <AccordionPrimitive.ItemContent
      data-slot="accordion-content"
      class="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      {...others}
    >
      <div class={cn("pt-0 pb-4", local.class)}>{local.children}</div>
    </AccordionPrimitive.ItemContent>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
