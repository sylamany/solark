import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/registry/default/ui/menu"

export default function MenuOnSelect() {
  const [last, setLast] = createSignal<string>()
  return (
    <div class="flex flex-col items-center gap-3">
      <Menu onSelect={(details) => setLast(details.value)}>
        <MenuTrigger asChild={(props) => <Button variant="outline" {...props()} />}>Export as…</MenuTrigger>
        <MenuContent>
          <MenuItem value="PDF">PDF</MenuItem>
          <MenuItem value="CSV">CSV</MenuItem>
          <MenuItem value="JSON">JSON</MenuItem>
        </MenuContent>
      </Menu>
      <p class="text-muted-foreground text-sm">{last() ? `Exported as ${last()}` : "Nothing exported yet"}</p>
    </div>
  )
}
