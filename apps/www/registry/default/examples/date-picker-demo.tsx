import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
} from "@/registry/default/ui/date-picker"

export default function DatePickerDemo() {
  return (
    <div class="flex flex-col gap-6">
      <DatePicker>
        <DatePickerLabel>Date of birth</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <DatePicker selectionMode="range">
        <DatePickerLabel>Trip</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
    </div>
  )
}
