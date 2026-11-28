import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Open popover
      </PopoverTrigger>
      <PopoverContent>
        <div class="grid gap-4">
          <div class="space-y-1">
            <h4 class="leading-none font-medium">Dimensions</h4>
            <p class="text-muted-foreground text-sm">Set the dimensions for the layer.</p>
          </div>
          <div class="grid grid-cols-3 items-center gap-4">
            <Label for="popover-width">Width</Label>
            <Input id="popover-width" value="100%" class="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
