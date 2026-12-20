import type { DateValue } from "@ark-ui/solid/date-picker"

import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
  parseDate,
} from "@/registry/default/ui/date-picker"

// Weekends can't be booked. A Date in local time is enough to read the weekday.
const isWeekend = (date: DateValue) => {
  const day = new Date(date.year, date.month - 1, date.day).getDay()
  return day === 0 || day === 6
}

export default function DatePickerMinMax() {
  return (
    <div class="flex flex-col gap-2">
      <DatePicker
        min={parseDate("2026-03-02")}
        max={parseDate("2026-04-30")}
        defaultFocusedValue={parseDate("2026-03-02")}
        isDateUnavailable={isWeekend}
      >
        <DatePickerLabel>Appointment</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <p class="text-muted-foreground text-sm">Weekdays in March and April 2026 only.</p>
    </div>
  )
}
