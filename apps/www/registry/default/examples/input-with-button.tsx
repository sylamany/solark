import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"

export default function InputWithButton() {
  const [email, setEmail] = createSignal("")
  const [sent, setSent] = createSignal(false)

  return (
    <form
      class="flex w-full max-w-sm flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <div class="flex items-center gap-2">
        <Input
          type="email"
          required
          placeholder="you@example.com"
          value={email()}
          onInput={(e) => {
            setEmail(e.currentTarget.value)
            setSent(false)
          }}
        />
        <Button type="submit">Subscribe</Button>
      </div>
      <p class="text-muted-foreground text-sm">
        {sent() ? `Thanks! We'll write to ${email()}.` : "One email a month, no spam."}
      </p>
    </form>
  )
}
