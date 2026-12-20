import { createSignal, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupLabel,
} from "@/registry/default/ui/radio-group"

export default function RadioGroupForm() {
  const [submitted, setSubmitted] = createSignal<string>()
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setSubmitted(String(data.get("notify")))
  }
  return (
    <form class="flex w-64 flex-col gap-4" onSubmit={onSubmit}>
      <RadioGroup name="notify" required>
        <RadioGroupLabel>Notify me about…</RadioGroupLabel>
        <RadioGroupItem value="all">All new messages</RadioGroupItem>
        <RadioGroupItem value="mentions">Direct messages and mentions</RadioGroupItem>
        <RadioGroupItem value="none">Nothing</RadioGroupItem>
      </RadioGroup>
      <Button type="submit" class="w-fit">
        Save
      </Button>
      <Show when={submitted()}>
        <p class="text-muted-foreground text-sm">
          Submitted notify=<span class="text-foreground font-mono">{submitted()}</span>
        </p>
      </Show>
    </form>
  )
}
