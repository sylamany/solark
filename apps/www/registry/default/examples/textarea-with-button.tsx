import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaWithButton() {
  const [message, setMessage] = createSignal("")
  return (
    <form
      class="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        setMessage("")
      }}
    >
      <Textarea
        placeholder="Type your message here."
        value={message()}
        onInput={(event) => setMessage(event.currentTarget.value)}
      />
      <Button type="submit" disabled={message().trim() === ""}>
        Send message
      </Button>
    </form>
  )
}
