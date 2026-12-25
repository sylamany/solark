import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
  parseDate,
} from "@/registry/default/ui/date-picker"

export default function DatePickerControlled() {
  const [value, setValue] = createSignal([parseDate("2026-03-15")])

  return (
    <div class="flex flex-col gap-3">
      <DatePicker value={value()} onValueChange={(e) => setValue(e.value)}>
        <DatePickerLabel>Delivery date</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <p class="text-muted-foreground text-sm">
        Selected: <span class="text-foreground font-mono">{value()[0]?.toString() ?? "none"}</span>
      </p>
      <div class="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue([parseDate("2026-12-25")])}>
          Christmas
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue([])}>
          Clear
        </Button>
      </div>
    </div>
  )
}
