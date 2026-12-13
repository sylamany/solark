import { For } from "solid-js"

import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  ColorPickerSwatch,
  ColorPickerSwatchGroup,
  parseColor,
} from "@/registry/default/ui/color-picker"

const presets = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899"]

export default function ColorPickerDemo() {
  return (
    <ColorPicker defaultValue={parseColor("#3b82f6")}>
      <ColorPickerLabel>Brand color</ColorPickerLabel>
      <ColorPickerControl />
      <ColorPickerContent>
        <ColorPickerSwatchGroup>
          <For each={presets}>{(color) => <ColorPickerSwatch value={color} />}</For>
        </ColorPickerSwatchGroup>
      </ColorPickerContent>
    </ColorPicker>
  )
}
