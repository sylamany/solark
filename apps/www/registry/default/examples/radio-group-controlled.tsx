import { createSignal } from "solid-js"

import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupLabel,
} from "@/registry/default/ui/radio-group"

export default function RadioGroupControlled() {
  const [plan, setPlan] = createSignal<string | null>("monthly")
  return (
    <div class="flex flex-col gap-4">
      <RadioGroup value={plan()} onValueChange={(details) => setPlan(details.value)}>
        <RadioGroupLabel>Billing</RadioGroupLabel>
        <RadioGroupItem value="monthly">Monthly</RadioGroupItem>
        <RadioGroupItem value="yearly">Yearly (save 20%)</RadioGroupItem>
      </RadioGroup>
      <p class="text-muted-foreground text-sm">
        Selected: <span class="text-foreground font-medium">{plan() ?? "none"}</span>
      </p>
    </div>
  )
}
