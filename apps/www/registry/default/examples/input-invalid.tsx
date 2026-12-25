import { createSignal } from "solid-js"

import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputInvalid() {
  const [username, setUsername] = createSignal("ab")
  const invalid = () => username().length < 3

  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="username">Username</Label>
      <Input
        id="username"
        value={username()}
        onInput={(e) => setUsername(e.currentTarget.value)}
        aria-invalid={invalid() ? "true" : "false"}
        aria-describedby="username-error"
      />
      <p
        id="username-error"
        class={invalid() ? "text-destructive text-sm" : "text-muted-foreground text-sm"}
      >
        {invalid() ? "Use at least 3 characters." : "Looks good."}
      </p>
    </div>
  )
}
