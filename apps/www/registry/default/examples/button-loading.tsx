import { Loader2Icon } from "@lucide/solid"
import { createSignal, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"

export default function ButtonLoading() {
  const [loading, setLoading] = createSignal(false)
  const save = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }
  return (
    <Button disabled={loading()} onClick={save}>
      <Show when={loading()} fallback="Save changes">
        <Loader2Icon class="animate-spin" /> Saving…
      </Show>
    </Button>
  )
}
