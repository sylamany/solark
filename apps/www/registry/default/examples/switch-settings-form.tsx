import { createSignal, For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Switch, SwitchLabel } from "@/registry/default/ui/switch"

const settings = [
  { name: "marketing", label: "Marketing emails", description: "New products, features and offers." },
  { name: "security", label: "Security emails", description: "Sign-in alerts and password changes." },
]

export default function SwitchSettingsForm() {
  const [saved, setSaved] = createSignal("")
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setSaved([...data.keys()].join(", ") || "nothing")
  }
  return (
    <form onSubmit={onSubmit} class="flex w-full max-w-sm flex-col gap-4">
      <For each={settings}>
        {(setting) => (
          <div class="flex items-center justify-between gap-4 rounded-lg border p-3">
            <div class="grid gap-1">
              <span class="text-sm font-medium">{setting.label}</span>
              <span class="text-muted-foreground text-sm">{setting.description}</span>
            </div>
            <Switch name={setting.name} defaultChecked={setting.name === "security"}>
              <SwitchLabel class="sr-only">{setting.label}</SwitchLabel>
            </Switch>
          </div>
        )}
      </For>
      <Button type="submit" class="self-start">
        Save preferences
      </Button>
      <p class="text-muted-foreground text-sm">{saved() && `Submitted: ${saved()}`}</p>
    </form>
  )
}
