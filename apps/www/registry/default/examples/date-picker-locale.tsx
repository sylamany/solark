import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerLabel,
} from "@/registry/default/ui/date-picker"

export default function DatePickerLocale() {
  return (
    <div class="flex flex-col gap-6">
      <DatePicker locale="en-US">
        <DatePickerLabel>US format (mm/dd/yyyy)</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
      <DatePicker locale="de-DE" startOfWeek={1} fixedWeeks>
        <DatePickerLabel>German, weeks start on Monday</DatePickerLabel>
        <DatePickerControl />
        <DatePickerContent />
      </DatePicker>
    </div>
  )
}
