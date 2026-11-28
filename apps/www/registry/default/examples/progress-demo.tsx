import { createSignal, onCleanup, onSettled } from "solid-js"

import { Progress } from "@/registry/default/ui/progress"

export default function ProgressDemo() {
  const [value, setValue] = createSignal(0)
  onSettled(() => {
    // Fill in uneven steps, hold at 100% for a beat, then start over.
    const timer = setInterval(
      () => setValue((v) => (v >= 100 ? 0 : Math.min(100, v + 8 + Math.round(Math.random() * 17)))),
      700
    )
    onCleanup(() => clearInterval(timer))
  })
  return (
    <div class="w-[60%] space-y-2">
      <div class="flex justify-between text-sm">
        <span class="font-medium">Uploading…</span>
        <span class="text-muted-foreground tabular-nums">{value()}%</span>
      </div>
      <Progress value={value()} />
    </div>
  )
}
