import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerLabel,
  parseColor,
} from "@/registry/default/ui/color-picker"

export default function ColorPickerDisabled() {
  return (
    <div class="flex flex-col gap-6">
      <ColorPicker disabled defaultValue={parseColor("#64748b")}>
        <ColorPickerLabel>Disabled</ColorPickerLabel>
        <ColorPickerControl />
        <ColorPickerContent />
      </ColorPicker>
      <ColorPicker readOnly defaultValue={parseColor("#f97316")}>
        <ColorPickerLabel>Read-only</ColorPickerLabel>
        <ColorPickerControl />
        <ColorPickerContent />
      </ColorPicker>
    </div>
  )
}
