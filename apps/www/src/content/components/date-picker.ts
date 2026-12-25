import type { ComponentContent } from "../types"

export default {
  examples: [
    { slug: "controlled", title: "Controlled", description: "Own the value with value and onValueChange. Dates are CalendarDate objects; build them with parseDate(\"2026-03-15\")." },
    { slug: "min-max", title: "Min, max and unavailable dates", description: "Limit the range with min and max, and block specific days with unavailable." },
    { slug: "disabled", title: "Disabled and read-only", description: "disabled turns the field off; readOnly shows the value but prevents changes." },
    { slug: "locale", title: "Locale", description: "locale sets the date format and month names; startOfWeek sets the first day of the week (0 is Sunday)." },
  ],
  apiNotes: [
    "DatePicker wraps Ark UI's DatePicker and accepts all its Root props. It defaults to locale \"en-GB\" (dd/mm/yyyy), startOfWeek 0 and bottom-start placement.",
    "DatePickerContent has the day, month and year views built in; click the heading to switch views.",
  ],
  api: [
    {
      name: "DatePicker",
      description: "The root (Ark UI DatePicker.Root). Holds the value and the open state.",
      props: [
        { name: "value", type: "DateValue[]", description: "The selected dates (controlled)." },
        { name: "defaultValue", type: "DateValue[]", description: "The initially selected dates." },
        { name: "onValueChange", type: "(details: { value: DateValue[]; valueAsString: string[]; view: DateView }) => void", description: "Called when the selection changes." },
        { name: "selectionMode", type: '"single" | "multiple" | "range"', default: '"single"', description: 'How many dates can be picked. "range" shows a start and an end input.' },
        { name: "min", type: "DateValue", description: "The earliest selectable date." },
        { name: "max", type: "DateValue", description: "The latest selectable date." },
        { name: "unavailable", type: "DateMatchers", description: "Dates that can't be picked: a date, a { start, end } span, { weekday: [0, 6] }, a function returning true, or a list of these." },
        { name: "locale", type: "string", default: '"en-GB"', description: "Locale for formatting and parsing dates." },
        { name: "startOfWeek", type: "number", default: "0", description: "First day of the week, 0 (Sunday) to 6." },
        { name: "timeZone", type: "string", default: '"UTC"', description: "Time zone used for dates." },
        { name: "open", type: "boolean", description: "Whether the calendar is open (controlled)." },
        { name: "defaultOpen", type: "boolean", description: "Whether the calendar starts open." },
        { name: "onOpenChange", type: "(details: { open: boolean; value: DateValue[] }) => void", description: "Called when the calendar opens or closes." },
        { name: "closeOnSelect", type: "boolean", default: "true", description: "Close the calendar after a date is picked." },
        { name: "defaultFocusedValue", type: "DateValue", description: "The date the calendar shows first when nothing is selected." },
        { name: "fixedWeeks", type: "boolean", description: "Always show six weeks, so the calendar height doesn't change." },
        { name: "disabled", type: "boolean", description: "Disables the field and the calendar." },
        { name: "readOnly", type: "boolean", description: "Shows the value but prevents changes." },
        { name: "invalid", type: "boolean", description: "Marks the field invalid." },
        { name: "name", type: "string", description: "The name used when submitting a form." },
        { name: "positioning", type: "PositioningOptions", default: '{ placement: "bottom-start" }', description: "Where the calendar is placed relative to the field." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-disabled", value: "Present when disabled" },
        { name: "data-readonly", value: "Present when read-only" },
      ],
    },
    {
      name: "DatePickerLabel",
      description: "The field label (Ark UI DatePicker.Label), linked to the input.",
    },
    {
      name: "DatePickerControl",
      description: "The typed date input (two in range mode) and the calendar button, inside Ark UI's DatePicker.Control. Takes no children.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "DatePickerContent",
      description: "The calendar popover, rendered in a portal, with day, month and year views.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
      dataAttributes: [
        { name: "data-state", value: '"open" | "closed"' },
        { name: "data-placement", value: "The current placement, e.g. bottom-start" },
      ],
    },
    {
      name: "parseDate",
      description: "Re-exported from Ark UI. Turns an ISO string such as \"2026-03-15\" (or a Date) into a DateValue for value, defaultValue, min and max.",
    },
  ],
} satisfies ComponentContent
