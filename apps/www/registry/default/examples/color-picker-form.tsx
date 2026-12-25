import { createSignal, For, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  ColorPickerSwatch,
  ColorPickerSwatchGroup,
  parseColor,
} from "@/registry/default/ui/color-picker"

const presets = ["#0f172a", "#2563eb", "#16a34a", "#dc2626"]

export default function ColorPickerForm() {
  const [result, setResult] = createSignal("")
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setResult(String(data.get("theme-color")))
  }
  return (
    <form onSubmit={onSubmit} class="flex flex-col items-start gap-4">
      <ColorPicker name="theme-color" defaultValue={parseColor("#2563eb")}>
        <ColorPickerLabel>Theme color</ColorPickerLabel>
        <ColorPickerControl />
        <ColorPickerContent>
          <ColorPickerSwatchGroup>
            <For each={presets}>{(color) => <ColorPickerSwatch value={color} />}</For>
          </ColorPickerSwatchGroup>
        </ColorPickerContent>
      </ColorPicker>
      <Button type="submit" size="sm">
        Save
      </Button>
      <Show when={result()}>
        <p class="text-muted-foreground font-mono text-xs">theme-color = {result()}</p>
      </Show>
    </form>
  )
}
