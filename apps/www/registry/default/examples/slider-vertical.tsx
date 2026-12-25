import { For } from "solid-js"

import { Slider } from "@/registry/default/ui/slider"

const bands = [
  { name: "Bass", value: 70 },
  { name: "Mid", value: 45 },
  { name: "Treble", value: 60 },
]

export default function SliderVertical() {
  return (
    <div class="flex h-48 items-stretch gap-8">
      <For each={bands}>
        {(band) => (
          <div class="flex flex-col items-center gap-2">
            <Slider orientation="vertical" defaultValue={[band.value]} getAriaLabel={() => band.name} />
            <span class="text-muted-foreground text-xs">{band.name}</span>
          </div>
        )}
      </For>
    </div>
  )
}
