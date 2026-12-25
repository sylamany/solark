import { Loader2Icon } from "@lucide/solid"
import { createSignal, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/default/ui/dialog"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function DialogControlled() {
  const [open, setOpen] = createSignal(false)
  const [saving, setSaving] = createSignal(false)
  const [name, setName] = createSignal("Design system")

  const save = (e: SubmitEvent) => {
    e.preventDefault()
    setSaving(true)
    // Close from code once the work is done.
    setTimeout(() => {
      setSaving(false)
      setOpen(false)
    }, 1000)
  }

  return (
    <div class="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Rename project
      </Button>
      <p class="text-muted-foreground text-sm">Project: {name()}</p>
      <Dialog open={open()} onOpenChange={(e) => setOpen(e.open)}>
        <DialogContent>
          <form onSubmit={save} class="grid gap-4">
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>The dialog closes itself when saving finishes.</DialogDescription>
            </DialogHeader>
            <div class="grid gap-2">
              <Label for="project-name">Name</Label>
              <Input
                id="project-name"
                value={name()}
                onInput={(e) => setName(e.currentTarget.value)}
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={saving()}>
                <Show when={saving()} fallback="Save">
                  <Loader2Icon class="animate-spin" /> Saving…
                </Show>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
