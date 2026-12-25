import { Avatar, AvatarFallback, AvatarImage } from "@/registry/default/ui/avatar"

export default function AvatarSizes() {
  return (
    <div class="flex items-center justify-center gap-4">
      <Avatar class="size-6">
        <AvatarImage src="./avatar-placeholder.svg" alt="Small avatar" />
        <AvatarFallback class="text-[10px]">SM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="./avatar-placeholder.svg" alt="Default avatar" />
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar class="size-12">
        <AvatarImage src="./avatar-placeholder.svg" alt="Large avatar" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
      <Avatar class="size-16 rounded-lg">
        <AvatarImage src="./avatar-placeholder.svg" alt="Square avatar" />
        <AvatarFallback class="rounded-lg">SQ</AvatarFallback>
      </Avatar>
    </div>
  )
}
