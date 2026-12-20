import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
  parseDate,
} from "@/registry/default/ui/date-picker"

export default function DatePickerDisabled() {
  return (
    <div class="flex flex-col gap-6">
      <DatePicker disabled defaultValue={[parseDate("2026-01-10")]}>
        <DatePickerLabel>Start date (disabled)</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <DatePicker readOnly defaultValue={[parseDate("2025-09-01")]}>
        <DatePickerLabel>Joined (read-only)</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
    </div>
  )
}
