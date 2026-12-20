import { ChevronDownIcon } from "lucide-solid"
import { createStore } from "solid-js/store"
import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/default/ui/menu"

const columns = ["email", "status", "amount", "created"] as const

export default function MenuCheckboxes() {
  const [visible, setVisible] = createStore<Record<string, boolean>>({
    email: true,
    status: true,
    amount: false,
    created: true,
  })
  return (
    // closeOnSelect={false} keeps the menu open while toggling several columns.
    <Menu closeOnSelect={false}>
      <MenuTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Columns <ChevronDownIcon />
      </MenuTrigger>
      <MenuContent class="w-44">
        <MenuLabel>Toggle columns</MenuLabel>
        <MenuSeparator />
        <For each={columns}>
          {(column) => (
            <MenuCheckboxItem
              value={column}
              checked={visible[column]}
              onCheckedChange={(checked) => setVisible(column, checked)}
              class="capitalize"
            >
              {column}
            </MenuCheckboxItem>
          )}
        </For>
      </MenuContent>
    </Menu>
  )
}
