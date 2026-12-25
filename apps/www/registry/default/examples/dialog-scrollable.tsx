import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/default/ui/dialog"

const sections = Array.from({ length: 12 }, (_, i) => i + 1)

export default function DialogScrollable() {
  return (
    <Dialog>
      <DialogTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Terms of service
      </DialogTrigger>
      <DialogContent class="flex max-h-[min(600px,80vh)] flex-col">
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Last updated March 2026.</DialogDescription>
        </DialogHeader>
        <div class="-mx-6 flex-1 overflow-y-auto border-y px-6 py-4 text-sm">
          <For each={sections}>
            {(n) => (
              <section class="mb-4 last:mb-0">
                <h3 class="mb-1 font-medium">Section {n}</h3>
                <p class="text-muted-foreground">
                  By using the service you agree to these terms. The header and footer stay in
                  place while this part scrolls.
                </p>
              </section>
            )}
          </For>
        </div>
        <DialogFooter>
          <DialogClose asChild={(props) => <Button variant="outline" {...props()} />}>
            Decline
          </DialogClose>
          <DialogClose asChild={(props) => <Button {...props()} />}>Accept</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
