import { EllipsisIcon } from "@lucide/solid"
import { For } from "solid-js"

import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/registry/default/ui/menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/default/ui/table"

const orders = [
  { id: "#3210", customer: "Olivia Martin", status: "Delivered", total: "$42.25" },
  { id: "#3209", customer: "Ava Johnson", status: "Shipped", total: "$74.99" },
  { id: "#3208", customer: "Michael Brown", status: "Processing", total: "$64.75" },
  { id: "#3207", customer: "Lisa Anderson", status: "Cancelled", total: "$34.50" },
]

const variant = (s: string) =>
  s === "Delivered" ? "default" : s === "Cancelled" ? "destructive" : s === "Shipped" ? "secondary" : "outline"

export default function TableWithActions() {
  return (
    <Table class="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead class="text-right">Total</TableHead>
          <TableHead class="w-10">
            <span class="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <For each={orders}>
          {(o) => (
            <TableRow>
              <TableCell class="font-medium">{o.id}</TableCell>
              <TableCell>{o.customer}</TableCell>
              <TableCell>
                <Badge variant={variant(o.status)}>{o.status}</Badge>
              </TableCell>
              <TableCell class="text-right">{o.total}</TableCell>
              <TableCell>
                <Menu positioning={{ placement: "bottom-end" }}>
                  <MenuTrigger
                    asChild={(props) => (
                      <Button variant="ghost" size="icon" class="size-8" aria-label={`Actions for ${o.id}`} {...props()} />
                    )}
                  >
                    <EllipsisIcon />
                  </MenuTrigger>
                  <MenuContent class="w-40">
                    <MenuItem value="view">View order</MenuItem>
                    <MenuItem value="copy">Copy order ID</MenuItem>
                    <MenuSeparator />
                    <MenuItem value="cancel" variant="destructive">
                      Cancel order
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </TableCell>
            </TableRow>
          )}
        </For>
      </TableBody>
    </Table>
  )
}
