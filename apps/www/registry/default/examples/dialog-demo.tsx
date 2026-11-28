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
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <div class="grid gap-2">
          <Label for="dialog-name">Name</Label>
          <Input id="dialog-name" value="Sam Lee" />
        </div>
        <DialogFooter>
          <DialogClose asChild={(props) => <Button variant="outline" {...props()} />}>
            Cancel
          </DialogClose>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
