import { createSignal, For, Show } from "solid-js"

import { Input } from "@/registry/default/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/default/ui/table"

const countries = [
  { name: "Laos", capital: "Vientiane", region: "Asia" },
  { name: "Thailand", capital: "Bangkok", region: "Asia" },
  { name: "France", capital: "Paris", region: "Europe" },
  { name: "Germany", capital: "Berlin", region: "Europe" },
  { name: "Kenya", capital: "Nairobi", region: "Africa" },
  { name: "Brazil", capital: "Brasília", region: "Americas" },
]

export default function TableFilter() {
  const [query, setQuery] = createSignal("")
  const rows = () => {
    const q = query().trim().toLowerCase()
    return countries.filter((c) => Object.values(c).some((v) => v.toLowerCase().includes(q)))
  }

  return (
    <div class="w-full max-w-md space-y-3">
      <Input
        placeholder="Filter countries…"
        aria-label="Filter countries"
        value={query()}
        onInput={(e) => setQuery(e.currentTarget.value)}
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Country</TableHead>
            <TableHead>Capital</TableHead>
            <TableHead>Region</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <For each={rows()}>
            {(c) => (
              <TableRow>
                <TableCell class="font-medium">{c.name}</TableCell>
                <TableCell>{c.capital}</TableCell>
                <TableCell>{c.region}</TableCell>
              </TableRow>
            )}
          </For>
          <Show when={rows().length === 0}>
            <TableRow>
              <TableCell colSpan={3} class="text-muted-foreground h-20 text-center">
                No results.
              </TableCell>
            </TableRow>
          </Show>
        </TableBody>
      </Table>
    </div>
  )
}
