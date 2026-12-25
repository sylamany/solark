import { createSignal } from "solid-js"

import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

const MAX = 120

export default function TextareaInvalid() {
  const [text, setText] = createSignal(
    "This feedback is far too long for the field, so the textarea is marked invalid and the counter turns red until you shorten it a bit."
  )
  const tooLong = () => text().length > MAX
  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="textarea-feedback">Feedback</Label>
      <Textarea
        id="textarea-feedback"
        value={text()}
        onInput={(event) => setText(event.currentTarget.value)}
        aria-invalid={tooLong() ? "true" : "false"}
        aria-describedby="textarea-feedback-hint"
      />
      <p
        id="textarea-feedback-hint"
        class={tooLong() ? "text-destructive text-sm" : "text-muted-foreground text-sm"}
      >
        {text().length}/{MAX} characters
      </p>
    </div>
  )
}
