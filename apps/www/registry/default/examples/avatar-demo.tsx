import { Avatar, AvatarFallback, AvatarImage } from "@/registry/default/ui/avatar"

export default function AvatarDemo() {
  return (
    <div class="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="./avatar-placeholder.svg" alt="Placeholder user" />
        <AvatarFallback>SK</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar class="size-10">
        <AvatarFallback>CD</AvatarFallback>
      </Avatar>
    </div>
  )
}
