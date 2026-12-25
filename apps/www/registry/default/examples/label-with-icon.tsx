import { LockIcon, MailIcon } from "@lucide/solid"

import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelWithIcon() {
  return (
    <div class="grid w-full max-w-sm gap-4">
      <div class="grid gap-2">
        <Label for="icon-email">
          <MailIcon class="text-muted-foreground size-4" /> Email
        </Label>
        <Input id="icon-email" type="email" placeholder="you@example.com" />
      </div>
      <div class="grid gap-2">
        <Label for="icon-password">
          <LockIcon class="text-muted-foreground size-4" /> Password
        </Label>
        <Input id="icon-password" type="password" />
      </div>
    </div>
  )
}
