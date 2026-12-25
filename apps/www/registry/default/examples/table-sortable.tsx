import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "@lucide/solid"
import { createMemo, createSignal, For, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/default/ui/table"

type Row = { name: string; stars: number; updated: string }
type Key = keyof Row

const repos: Row[] = [
  { name: "solark", stars: 128, updated: "2026-12-21" },
  { name: "ark-ui", stars: 4890, updated: "2026-12-18" },
  { name: "zag", stars: 4310, updated: "2026-12-15" },
  { name: "solid", stars: 33400, updated: "2026-12-20" },
]

export default function TableSortable() {
  const [sort, setSort] = createSignal<{ key: Key; dir: "asc" | "desc" }>({ key: "stars", dir: "desc" })
  const rows = createMemo(() => {
    const { key, dir } = sort()
    return [...repos].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (dir === "asc" ? 1 : -1))
  })
  const toggle = (key: Key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }))

  const Header = (p: { col: Key; label: string; class?: string }) => (
    <TableHead
      class={p.class}
      aria-sort={sort().key === p.col ? (sort().dir === "asc" ? "ascending" : "descending") : "none"}
    >
      <Button variant="ghost" size="sm" class="-ml-3" onClick={() => toggle(p.col)}>
        {p.label}
        <Show when={sort().key === p.col} fallback={<ArrowUpDownIcon class="opacity-50" />}>
          <Show when={sort().dir === "asc"} fallback={<ArrowDownIcon />}>
            <ArrowUpIcon />
          </Show>
        </Show>
      </Button>
    </TableHead>
  )

  return (
    <Table class="max-w-lg">
      <TableHeader>
        <TableRow>
          <Header col="name" label="Repository" />
          <Header col="stars" label="Stars" />
          <Header col="updated" label="Updated" />
        </TableRow>
      </TableHeader>
      <TableBody>
        <For each={rows()}>
          {(r) => (
            <TableRow>
              <TableCell class="font-medium">{r.name}</TableCell>
              <TableCell class="tabular-nums">{r.stars.toLocaleString("en-US")}</TableCell>
              <TableCell class="text-muted-foreground">{r.updated}</TableCell>
            </TableRow>
          )}
        </For>
      </TableBody>
    </Table>
  )
}
