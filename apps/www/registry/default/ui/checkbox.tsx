import { Checkbox as CheckboxPrimitive } from "@ark-ui/solid/checkbox"
import { CheckIcon } from "lucide-solid"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Checkbox(props: CheckboxPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      class={cn(
        "group inline-flex items-center gap-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class
      )}
      {...others}
    >
      <CheckboxPrimitive.Control
        data-slot="checkbox-control"
        class="border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary data-focus-visible:border-ring data-focus-visible:ring-ring/50 data-invalid:ring-destructive/20 dark:data-invalid:ring-destructive/40 data-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none data-focus-visible:ring-[3px]"
      >
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          class="flex items-center justify-center text-current transition-none"
        >
          <CheckIcon class="size-3.5" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Control>
      {local.children}
      <CheckboxPrimitive.HiddenInput />
    </CheckboxPrimitive.Root>
  )
}

function CheckboxLabel(props: CheckboxPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <CheckboxPrimitive.Label
      data-slot="checkbox-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...others}
    />
  )
}

export { Checkbox, CheckboxLabel }
