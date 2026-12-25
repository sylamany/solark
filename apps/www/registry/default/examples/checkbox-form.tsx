import { createSignal, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Checkbox, CheckboxLabel } from "@/registry/default/ui/checkbox"

export default function CheckboxForm() {
  const [accepted, setAccepted] = createSignal(false)
  const [submitted, setSubmitted] = createSignal(false)
  const [result, setResult] = createSignal("")

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!accepted()) return
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setResult(JSON.stringify(Object.fromEntries(data)))
  }

  return (
    <form onSubmit={onSubmit} class="flex w-full max-w-xs flex-col gap-4">
      <Checkbox
        name="terms"
        value="yes"
        required
        invalid={submitted() && !accepted()}
        checked={accepted()}
        onCheckedChange={(details) => setAccepted(details.checked === true)}
      >
        <CheckboxLabel>I agree to the terms of service</CheckboxLabel>
      </Checkbox>
      <Checkbox name="newsletter" value="weekly" defaultChecked>
        <CheckboxLabel>Send me the weekly newsletter</CheckboxLabel>
      </Checkbox>
      <Show when={submitted() && !accepted()}>
        <p class="text-destructive text-sm">You must accept the terms.</p>
      </Show>
      <Button type="submit" class="w-fit">
        Sign up
      </Button>
      <Show when={result()}>
        <p class="text-muted-foreground font-mono text-xs">{result()}</p>
      </Show>
    </form>
  )
}
