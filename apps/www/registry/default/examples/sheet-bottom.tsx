import { LinkIcon, MailIcon, MessageCircleIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet"

export default function SheetBottom() {
  return (
    <Sheet>
      <SheetTrigger asChild={(props) => <Button {...props()} />}>Share</SheetTrigger>
      <SheetContent side="bottom" showCloseButton={false} class="mx-auto max-w-md rounded-t-xl">
        <SheetHeader class="text-center">
          <SheetTitle>Share this page</SheetTitle>
          <SheetDescription>Choose how you want to send the link.</SheetDescription>
        </SheetHeader>
        <div class="grid grid-cols-3 gap-2 px-4">
          <Button variant="outline" class="h-16 flex-col">
            <LinkIcon /> Copy link
          </Button>
          <Button variant="outline" class="h-16 flex-col">
            <MailIcon /> Email
          </Button>
          <Button variant="outline" class="h-16 flex-col">
            <MessageCircleIcon /> Message
          </Button>
        </div>
        <SheetFooter>
          <SheetClose asChild={(props) => <Button variant="ghost" {...props()} />}>
            Cancel
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
