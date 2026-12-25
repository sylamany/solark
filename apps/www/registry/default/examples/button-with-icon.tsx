import { MailIcon, Trash2Icon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"

export default function ButtonWithIcon() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button>
        <MailIcon /> Login with Email
      </Button>
      <Button variant="destructive">
        <Trash2Icon /> Delete
      </Button>
    </div>
  )
}
