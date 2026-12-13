import { DatePicker as DatePickerPrimitive, parseDate } from "@ark-ui/solid/date-picker"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-solid"
import { For, Index, mergeProps, Show, splitProps } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"

/**
 * `defaultValue`/`value` take an array of dates: `[parseDate("2026-03-15")]`.
 * `selectionMode="range"` picks a start and an end, with an input for each.
 * Dates read and type as dd/mm/yyyy (locale "en-GB"), weeks start on Sunday; pass `locale`/`startOfWeek` to change.
 */
function DatePicker(props: DatePickerPrimitive.RootProps) {
  const merged = mergeProps(
    { locale: "en-GB", startOfWeek: 0, positioning: { placement: "bottom-start" as const } },
    props
  )
  const [local, others] = splitProps(merged, ["class"])
  return (
    <DatePickerPrimitive.Root
      data-slot="date-picker"
      class={cn("flex flex-col gap-2", local.class)}
      {...others}
    />
  )
}

function DatePickerLabel(props: DatePickerPrimitive.LabelProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <DatePickerPrimitive.Label
      data-slot="date-picker-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...others}
    />
  )
}

const INPUT =
  "placeholder:text-muted-foreground h-full w-full min-w-0 bg-transparent text-sm outline-none disabled:cursor-not-allowed"

/** The typed field (two in range mode) and the button that opens the calendar. */
function DatePickerControl(props: DatePickerPrimitive.ControlProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <DatePickerPrimitive.Control
      data-slot="date-picker-control"
      class={cn(
        "border-input focus-within:border-ring focus-within:ring-ring/50 dark:bg-input/30 has-aria-invalid:border-destructive flex h-9 w-fit items-center gap-2 rounded-md border bg-transparent pr-1 pl-3 shadow-xs transition-[color,box-shadow] focus-within:ring-[3px] has-disabled:opacity-50",
        local.class
      )}
      {...others}
    >
      <DatePickerPrimitive.Context>
        {(api) => (
          <>
            <DatePickerPrimitive.Input data-slot="date-picker-input" index={0} class={cn(INPUT, "w-24")} />
            <Show when={api().selectionMode === "range"}>
              <span class="text-muted-foreground text-sm">–</span>
              <DatePickerPrimitive.Input data-slot="date-picker-input" index={1} class={cn(INPUT, "w-24")} />
            </Show>
          </>
        )}
      </DatePickerPrimitive.Context>
      <DatePickerPrimitive.Trigger
        data-slot="date-picker-trigger"
        class="text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 flex size-7 shrink-0 items-center justify-center rounded-sm outline-none focus-visible:ring-[3px] disabled:pointer-events-none"
      >
        <CalendarIcon class="size-4" />
      </DatePickerPrimitive.Trigger>
    </DatePickerPrimitive.Control>
  )
}

const NAV =
  "hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 flex size-7 items-center justify-center rounded-md outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50"

/** Previous, the heading (click it to zoom out: days → months → years) and next. */
function Header() {
  return (
    <DatePickerPrimitive.ViewControl class="flex items-center justify-between gap-1 pb-2">
      <DatePickerPrimitive.PrevTrigger data-slot="date-picker-prev" class={NAV}>
        <ChevronLeftIcon class="size-4" />
      </DatePickerPrimitive.PrevTrigger>
      <DatePickerPrimitive.ViewTrigger
        data-slot="date-picker-view-trigger"
        class="hover:bg-accent focus-visible:ring-ring/50 rounded-md px-2 py-1 text-sm font-medium outline-none focus-visible:ring-[3px]"
      >
        <DatePickerPrimitive.RangeText />
      </DatePickerPrimitive.ViewTrigger>
      <DatePickerPrimitive.NextTrigger data-slot="date-picker-next" class={NAV}>
        <ChevronRightIcon class="size-4" />
      </DatePickerPrimitive.NextTrigger>
    </DatePickerPrimitive.ViewControl>
  )
}

const CELL =
  "cursor-default select-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring/50 data-selected:bg-primary data-selected:text-primary-foreground data-disabled:text-muted-foreground flex items-center justify-center rounded-md text-sm outline-none focus-visible:ring-[3px] data-disabled:pointer-events-none data-disabled:opacity-50"

/** Months or years: a grid of buttons that zooms back in when one is picked. */
function Grid(props: { view: "month" | "year"; cells: { label: string; value: number }[][] }) {
  return (
    <DatePickerPrimitive.Table class="w-full border-collapse">
      <DatePickerPrimitive.TableBody>
        <For each={props.cells}>
          {(row) => (
            <DatePickerPrimitive.TableRow>
              <For each={row}>
                {(cell) => (
                  <DatePickerPrimitive.TableCell value={cell.value} class="p-0.5">
                    <DatePickerPrimitive.TableCellTrigger
                      data-slot={`date-picker-${props.view}`}
                      class={cn(CELL, "h-9 w-full")}
                    >
                      {cell.label}
                    </DatePickerPrimitive.TableCellTrigger>
                  </DatePickerPrimitive.TableCell>
                )}
              </For>
            </DatePickerPrimitive.TableRow>
          )}
        </For>
      </DatePickerPrimitive.TableBody>
    </DatePickerPrimitive.Table>
  )
}

/** The calendar, with day, month and year views built in. */
function DatePickerContent(props: DatePickerPrimitive.ContentProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <Portal>
      <DatePickerPrimitive.Positioner data-slot="date-picker-positioner">
        <DatePickerPrimitive.Content
          data-slot="date-picker-content"
          class={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[placement^=bottom]:slide-in-from-top-2 data-[placement^=left]:slide-in-from-right-2 data-[placement^=right]:slide-in-from-left-2 data-[placement^=top]:slide-in-from-bottom-2 relative z-50 w-72 rounded-md border p-3 shadow-md outline-none",
            local.class
          )}
          {...others}
        >
          <DatePickerPrimitive.Context>
            {(api) => (
              <>
                <DatePickerPrimitive.View view="day">
                  <Header />
                  <DatePickerPrimitive.Table class="w-full border-collapse">
                    <DatePickerPrimitive.TableHead>
                      <DatePickerPrimitive.TableRow>
                        <Index each={api().weekDays}>
                          {(weekDay) => (
                            <DatePickerPrimitive.TableHeader
                              class="text-muted-foreground pb-1 text-xs font-normal"
                              aria-label={weekDay().long}
                            >
                              {weekDay().narrow}
                            </DatePickerPrimitive.TableHeader>
                          )}
                        </Index>
                      </DatePickerPrimitive.TableRow>
                    </DatePickerPrimitive.TableHead>
                    <DatePickerPrimitive.TableBody>
                      <Index each={api().weeks}>
                        {(week) => (
                          <DatePickerPrimitive.TableRow>
                            <Index each={week()}>
                              {(day) => (
                                // No side padding: days in a range join into one band.
                                <DatePickerPrimitive.TableCell value={day()} class="px-0 py-0.5">
                                  <DatePickerPrimitive.TableCellTrigger
                                    data-slot="date-picker-day"
                                    class={cn(
                                      CELL,
                                      "h-8 w-full data-outside-range:text-muted-foreground data-today:font-semibold data-today:underline data-today:underline-offset-4 data-in-range:bg-accent data-in-range:rounded-none data-range-start:rounded-l-md data-range-end:rounded-r-md"
                                    )}
                                  >
                                    {day().day}
                                  </DatePickerPrimitive.TableCellTrigger>
                                </DatePickerPrimitive.TableCell>
                              )}
                            </Index>
                          </DatePickerPrimitive.TableRow>
                        )}
                      </Index>
                    </DatePickerPrimitive.TableBody>
                  </DatePickerPrimitive.Table>
                </DatePickerPrimitive.View>
                <DatePickerPrimitive.View view="month">
                  <Header />
                  <Grid view="month" cells={api().getMonthsGrid({ columns: 4, format: "short" })} />
                </DatePickerPrimitive.View>
                <DatePickerPrimitive.View view="year">
                  <Header />
                  <Grid view="year" cells={api().getYearsGrid({ columns: 4 })} />
                </DatePickerPrimitive.View>
              </>
            )}
          </DatePickerPrimitive.Context>
        </DatePickerPrimitive.Content>
      </DatePickerPrimitive.Positioner>
    </Portal>
  )
}

export { DatePicker, DatePickerContent, DatePickerControl, DatePickerLabel, parseDate }
