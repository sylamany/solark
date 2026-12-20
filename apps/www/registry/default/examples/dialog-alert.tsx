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

export default function DialogAlert() {
  return (
    <Dialog role="alertdialog" closeOnInteractOutside={false}>
      <DialogTrigger asChild={(props) => <Button variant="destructive" {...props()} />}>
        Delete account
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This permanently deletes your account and all of its data. This can't be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild={(props) => <Button variant="outline" {...props()} />}>
            Cancel
          </DialogClose>
          <DialogClose asChild={(props) => <Button variant="destructive" {...props()} />}>
            Delete
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
