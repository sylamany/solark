import { For } from "solid-js"

import { ScrollArea, ScrollBar } from "@/registry/default/ui/scroll-area"

const columns = ["Invoice", "Customer", "Status", "Method", "Date", "Amount"]
const rows = Array.from({ length: 20 }, (_, i) => [
  `INV-${String(i + 1).padStart(3, "0")}`,
  ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Linus Torvalds"][i % 4],
  ["Paid", "Pending", "Unpaid"][i % 3],
  ["Credit card", "PayPal", "Bank transfer"][i % 3],
  `2026-0${(i % 9) + 1}-1${i % 10}`,
  `$${(120 + i * 37).toFixed(2)}`,
])

export default function ScrollAreaBothAxes() {
  return (
    <ScrollArea class="h-64 w-80 rounded-md border sm:w-96">
      <table class="w-max text-sm">
        <thead class="bg-muted/50">
          <tr>
            <For each={columns}>
              {(column) => <th class="px-4 py-2 text-left font-medium">{column}</th>}
            </For>
          </tr>
        </thead>
        <tbody>
          <For each={rows}>
            {(row) => (
              <tr class="border-t">
                <For each={row}>{(cell) => <td class="px-4 py-2 whitespace-nowrap">{cell}</td>}</For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
