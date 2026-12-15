import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
} from "@/registry/default/ui/sheet"

const sides: SheetSide[] = ["top", "right", "bottom", "left"]

export default function SheetDemo() {
  return (
    <div class="grid grid-cols-2 gap-2">
      <For each={sides}>
        {(side) => (
          <Sheet>
            <SheetTrigger asChild={(props) => <Button variant="outline" class="capitalize" {...props()} />}>
              {side}
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Edit profile</SheetTitle>
                <SheetDescription>Make changes to your profile here.</SheetDescription>
              </SheetHeader>
              <div class="grid gap-2 px-4">
                <Label for={`sheet-name-${side}`}>Name</Label>
                <Input id={`sheet-name-${side}`} value="Sam Lee" />
              </div>
              <SheetFooter>
                <Button>Save changes</Button>
                <SheetClose asChild={(props) => <Button variant="outline" {...props()} />}>
                  Cancel
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        )}
      </For>
    </div>
  )
}
