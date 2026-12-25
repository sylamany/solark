import { createSignal, For } from "solid-js"

import { Checkbox, CheckboxLabel } from "@/registry/default/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/default/ui/table"

const people = [
  { id: "1", name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { id: "2", name: "Alan Turing", email: "alan@example.com", role: "Admin" },
  { id: "3", name: "Grace Hopper", email: "grace@example.com", role: "Member" },
  { id: "4", name: "Linus Torvalds", email: "linus@example.com", role: "Member" },
]

export default function TableSelectable() {
  const [selected, setSelected] = createSignal<string[]>(["2"])
  const all = () =>
    selected().length === people.length ? true : selected().length > 0 ? "indeterminate" : false
  const toggle = (id: string, on: boolean) =>
    setSelected((prev) => (on ? [...prev, id] : prev.filter((x) => x !== id)))

  return (
    <div class="w-full max-w-xl space-y-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead class="w-10">
              <Checkbox
                checked={all()}
                onCheckedChange={(d) => setSelected(d.checked === true ? people.map((p) => p.id) : [])}
              >
                <CheckboxLabel class="sr-only">Select all</CheckboxLabel>
              </Checkbox>
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <For each={people}>
            {(p) => (
              <TableRow data-state={selected().includes(p.id) ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    checked={selected().includes(p.id)}
                    onCheckedChange={(d) => toggle(p.id, d.checked === true)}
                  >
                    <CheckboxLabel class="sr-only">Select {p.name}</CheckboxLabel>
                  </Checkbox>
                </TableCell>
                <TableCell class="font-medium">{p.name}</TableCell>
                <TableCell>{p.email}</TableCell>
                <TableCell>{p.role}</TableCell>
              </TableRow>
            )}
          </For>
        </TableBody>
      </Table>
      <p class="text-muted-foreground text-sm">
        {selected().length} of {people.length} row(s) selected.
      </p>
    </div>
  )
}
