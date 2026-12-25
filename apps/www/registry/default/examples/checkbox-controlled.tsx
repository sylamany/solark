import { createSignal } from "solid-js"

import { Checkbox, CheckboxLabel } from "@/registry/default/ui/checkbox"

export default function CheckboxControlled() {
  const [checked, setChecked] = createSignal(false)
  return (
    <div class="flex flex-col items-center gap-3">
      <Checkbox checked={checked()} onCheckedChange={(details) => setChecked(details.checked === true)}>
        <CheckboxLabel>Enable notifications</CheckboxLabel>
      </Checkbox>
      <p class="text-muted-foreground text-sm">Notifications are {checked() ? "on" : "off"}.</p>
    </div>
  )
}
