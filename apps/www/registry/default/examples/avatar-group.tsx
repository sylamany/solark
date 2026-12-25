import { For } from "solid-js"

import { Avatar, AvatarFallback, AvatarImage } from "@/registry/default/ui/avatar"

const team = [
  { initials: "SK", image: "./avatar-placeholder.svg" },
  { initials: "AB" },
  { initials: "CD" },
  { initials: "EF" },
]

export default function AvatarGroup() {
  return (
    <div class="flex -space-x-2">
      <For each={team}>
        {(member) => (
          <Avatar class="ring-background size-9 ring-2">
            {member.image && <AvatarImage src={member.image} alt={member.initials} />}
            <AvatarFallback>{member.initials}</AvatarFallback>
          </Avatar>
        )}
      </For>
      <Avatar class="ring-background size-9 ring-2">
        <AvatarFallback class="text-muted-foreground text-xs">+5</AvatarFallback>
      </Avatar>
    </div>
  )
}
