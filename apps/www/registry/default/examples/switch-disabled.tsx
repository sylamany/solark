import { Switch, SwitchLabel } from "@/registry/default/ui/switch"

export default function SwitchDisabled() {
  return (
    <div class="flex flex-col gap-4">
      <Switch disabled>
        <SwitchLabel>Beta features (unavailable)</SwitchLabel>
      </Switch>
      <Switch disabled defaultChecked>
        <SwitchLabel>Required cookies</SwitchLabel>
      </Switch>
    </div>
  )
}
