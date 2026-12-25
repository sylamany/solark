import { XIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover"

export default function PopoverWithClose() {
  return (
    // dismissable: only the close button or Escape dismisses it, not an outside press or focus.
    <Popover dismissable={(details) => details.reason === "escape-key"}>
      <PopoverTrigger asChild={(props) => <Button {...props()} />}>Share</PopoverTrigger>
      <PopoverContent class="w-80">
        <div class="flex items-start justify-between">
          <div class="space-y-1">
            <h4 class="leading-none font-medium">Share link</h4>
            <p class="text-muted-foreground text-sm">Anyone with the link can view.</p>
          </div>
          <PopoverClose
            asChild={(props) => (
              <Button variant="ghost" size="icon" class="-mt-2 -mr-2 size-7" aria-label="Close" {...props()} />
            )}
          >
            <XIcon />
          </PopoverClose>
        </div>
        <Input readonly value="https://example.com/s/a1b2c3" class="mt-3 h-8" />
      </PopoverContent>
    </Popover>
  )
}
