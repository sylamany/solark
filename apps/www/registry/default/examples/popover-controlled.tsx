import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Label } from "@/registry/default/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover"
import { Textarea } from "@/registry/default/ui/textarea"

export default function PopoverControlled() {
  const [open, setOpen] = createSignal(false)
  const [note, setNote] = createSignal("")
  return (
    <div class="flex flex-col items-center gap-3">
      <Popover open={open()} onOpenChange={(d) => setOpen(d.open)}>
        <PopoverTrigger asChild={(props) => <Button variant="outline" {...props()} />}>Add note</PopoverTrigger>
        <PopoverContent>
          <form
            class="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              setNote(new FormData(e.currentTarget).get("note") as string)
              setOpen(false)
            }}
          >
            <Label for="popover-note">Note</Label>
            <Textarea id="popover-note" name="note" value={note()} placeholder="Write something…" />
            <Button type="submit" size="sm" class="justify-self-end">
              Save
            </Button>
          </form>
        </PopoverContent>
      </Popover>
      <p class="text-muted-foreground max-w-xs truncate text-sm">{note() || "No note yet"}</p>
    </div>
  )
}
