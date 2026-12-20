import { createSignal } from "solid-js"

import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  parseColor,
} from "@/registry/default/ui/color-picker"

export default function ColorPickerControlled() {
  const [color, setColor] = createSignal(parseColor("hsl(262, 83%, 58%)"))
  return (
    <div class="flex flex-col items-center gap-4">
      <ColorPicker value={color()} onValueChange={(details) => setColor(details.value)}>
        <ColorPickerLabel>Accent color</ColorPickerLabel>
        <ColorPickerControl />
        <ColorPickerContent />
      </ColorPicker>
      <div
        class="flex h-16 w-48 items-center justify-center rounded-md text-sm font-medium text-white shadow-sm"
        style={{ "background-color": color().toString("css") }}
      >
        {color().toString("hex")}
      </div>
    </div>
  )
}
