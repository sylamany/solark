import { UserIcon } from "@lucide/solid"
import { createSignal } from "solid-js"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/default/ui/avatar"

export default function AvatarFallbackExample() {
  const [status, setStatus] = createSignal("loading")
  return (
    <div class="flex flex-col items-center gap-3">
      <div class="flex items-center gap-4">
        <Avatar class="size-10" onStatusChange={(details) => setStatus(details.status)}>
          <AvatarImage src="./missing-photo.png" alt="Jane Doe" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Avatar class="size-10">
          <AvatarFallback>
            <UserIcon class="text-muted-foreground size-5" />
          </AvatarFallback>
        </Avatar>
      </div>
      <p class="text-muted-foreground text-sm">Image status: {status()}</p>
    </div>
  )
}
