import { omit } from "solid-js"
import { type ComponentProps } from "@solidjs/web"

import { cn } from "@/registry/default/lib/utils"

/** The table, wrapped in a container that scrolls sideways when the table is wider than its parent. */
function Table(props: ComponentProps<"table">) {
  const others = omit(props, "class")
  return (
    <div data-slot="table-container" class="relative w-full overflow-x-auto">
      <table data-slot="table" class={cn("w-full caption-bottom text-sm", props.class)} {...others} />
    </div>
  )
}

function TableHeader(props: ComponentProps<"thead">) {
  const others = omit(props, "class")
  return <thead data-slot="table-header" class={cn("[&_tr]:border-b", props.class)} {...others} />
}

function TableBody(props: ComponentProps<"tbody">) {
  const others = omit(props, "class")
  return <tbody data-slot="table-body" class={cn("[&_tr:last-child]:border-0", props.class)} {...others} />
}

function TableFooter(props: ComponentProps<"tfoot">) {
  const others = omit(props, "class")
  return (
    <tfoot
      data-slot="table-footer"
      class={cn("bg-muted/50 border-t font-medium [&>tr]:last:border-b-0", props.class)}
      {...others}
    />
  )
}

function TableRow(props: ComponentProps<"tr">) {
  const others = omit(props, "class")
  return (
    <tr
      data-slot="table-row"
      class={cn("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", props.class)}
      {...others}
    />
  )
}

function TableHead(props: ComponentProps<"th">) {
  const others = omit(props, "class")
  return (
    <th
      data-slot="table-head"
      class={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([data-slot=checkbox])]:pr-0 [&>[data-slot=checkbox]]:translate-y-[2px]",
        props.class
      )}
      {...others}
    />
  )
}

function TableCell(props: ComponentProps<"td">) {
  const others = omit(props, "class")
  return (
    <td
      data-slot="table-cell"
      class={cn(
        "p-2 align-middle whitespace-nowrap [&:has([data-slot=checkbox])]:pr-0 [&>[data-slot=checkbox]]:translate-y-[2px]",
        props.class
      )}
      {...others}
    />
  )
}

function TableCaption(props: ComponentProps<"caption">) {
  const others = omit(props, "class")
  return (
    <caption data-slot="table-caption" class={cn("text-muted-foreground mt-4 text-sm", props.class)} {...others} />
  )
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption }
