import { Switch as SwitchPrimitive } from "@ark-ui/solid/switch"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Switch(props: SwitchPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      class={cn(
        "group inline-flex items-center gap-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class
      )}
      {...others}
    >
      <SwitchPrimitive.Control
        data-slot="switch-control"
        class="peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input data-focus-visible:border-ring data-focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none data-focus-visible:ring-[3px]"
      >
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          class="bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
        />
      </SwitchPrimitive.Control>
      {local.children}
      <SwitchPrimitive.HiddenInput />
    </SwitchPrimitive.Root>
  )
}

function SwitchLabel(props: SwitchPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <SwitchPrimitive.Label
      data-slot="switch-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...others}
    />
  )
}

export { Switch, SwitchLabel }
