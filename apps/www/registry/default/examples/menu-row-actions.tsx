import { EllipsisIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/default/ui/menu"

export default function MenuRowActions() {
  return (
    <div class="flex w-full max-w-sm items-center justify-between rounded-md border px-4 py-3">
      <div>
        <p class="text-sm font-medium">INV-0042</p>
        <p class="text-muted-foreground text-sm">$250.00 · Paid</p>
      </div>
      <Menu positioning={{ placement: "bottom-end" }}>
        <MenuTrigger
          asChild={(props) => <Button variant="ghost" size="icon" aria-label="Open actions" {...props()} />}
        >
          <EllipsisIcon />
        </MenuTrigger>
        <MenuContent class="w-40">
          <MenuLabel>Actions</MenuLabel>
          <MenuItem value="copy">Copy invoice ID</MenuItem>
          <MenuItem value="view">View customer</MenuItem>
          <MenuSeparator />
          <MenuItem value="refund" variant="destructive">
            Refund
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}
