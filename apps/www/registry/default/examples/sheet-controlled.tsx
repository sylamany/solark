import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet"

export default function SheetControlled() {
  const [open, setOpen] = createSignal(false)
  const [sent, setSent] = createSignal(0)
  const send = (event: SubmitEvent) => {
    event.preventDefault()
    setSent(sent() + 1)
    setOpen(false)
  }
  return (
    <div class="flex flex-col items-center gap-3">
      <Sheet open={open()} onOpenChange={(details) => setOpen(details.open)}>
        <SheetTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
          Send feedback
        </SheetTrigger>
        <SheetContent>
          <form class="flex h-full flex-col" onSubmit={send}>
            <SheetHeader>
              <SheetTitle>Feedback</SheetTitle>
              <SheetDescription>
                The sheet closes itself after you submit, because its open state is yours.
              </SheetDescription>
            </SheetHeader>
            <div class="grid gap-2 px-4">
              <Label for="sheet-feedback">Message</Label>
              <Textarea id="sheet-feedback" placeholder="What could be better?" required />
            </div>
            <SheetFooter>
              <Button type="submit">Send</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <p class="text-muted-foreground text-sm">Feedback sent: {sent()}</p>
    </div>
  )
}
