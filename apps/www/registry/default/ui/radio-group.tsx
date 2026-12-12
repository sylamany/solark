import { RadioGroup as RadioGroupPrimitive } from "@ark-ui/solid/radio-group"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function RadioGroup(props: RadioGroupPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      class={cn(
        "grid gap-3 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-4",
        local.class
      )}
      {...others}
    />
  )
}

/** Names the group for screen readers (`aria-labelledby`). */
function RadioGroupLabel(props: RadioGroupPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <RadioGroupPrimitive.Label
      data-slot="radio-group-label"
      class={cn("text-sm leading-none font-medium", local.class)}
      {...others}
    />
  )
}

/** Children are the item's label. */
function RadioGroupItem(props: RadioGroupPrimitive.ItemProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      class={cn(
        "inline-flex items-center gap-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class
      )}
      {...others}
    >
      <RadioGroupPrimitive.ItemControl
        data-slot="radio-group-control"
        class="group border-input text-primary dark:bg-input/30 data-focus-visible:border-ring data-focus-visible:ring-ring/50 data-invalid:ring-destructive/20 dark:data-invalid:ring-destructive/40 data-invalid:border-destructive flex aspect-square size-4 shrink-0 items-center justify-center rounded-full border shadow-xs transition-[color,box-shadow] outline-none data-focus-visible:ring-[3px]"
      >
        <span
          data-slot="radio-group-indicator"
          class="invisible size-2 rounded-full bg-current group-data-[state=checked]:visible"
        />
      </RadioGroupPrimitive.ItemControl>
      <RadioGroupPrimitive.ItemText
        data-slot="radio-group-item-text"
        class="text-sm leading-none font-medium select-none"
      >
        {local.children}
      </RadioGroupPrimitive.ItemText>
      <RadioGroupPrimitive.ItemHiddenInput />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem, RadioGroupLabel }
