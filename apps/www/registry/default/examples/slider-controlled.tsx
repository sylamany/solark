import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Slider, SliderLabel } from "@/registry/default/ui/slider"

export default function SliderControlled() {
  const [value, setValue] = createSignal([40])
  return (
    <div class="flex w-72 flex-col gap-4">
      <Slider value={value()} onValueChange={(details) => setValue(details.value)}>
        <div class="flex justify-between">
          <SliderLabel>Brightness</SliderLabel>
          <span class="text-muted-foreground text-sm tabular-nums">{value()[0]}%</span>
        </div>
      </Slider>
      <div class="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue([0])}>
          Off
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue([100])}>
          Max
        </Button>
      </div>
    </div>
  )
}
