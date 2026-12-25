import { createSignal } from "solid-js"

import { Switch, SwitchLabel } from "@/registry/default/ui/switch"

export default function SwitchControlled() {
  const [checked, setChecked] = createSignal(true)
  return (
    <div class="flex flex-col items-center gap-3">
      <Switch checked={checked()} onCheckedChange={(details) => setChecked(details.checked)}>
        <SwitchLabel>Email notifications</SwitchLabel>
      </Switch>
      <p class="text-muted-foreground text-sm">
        Notifications are {checked() ? "on" : "off"}.
      </p>
    </div>
  )
}
