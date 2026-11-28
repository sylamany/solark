import { Avatar as AvatarPrimitive } from "@ark-ui/solid/avatar"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Avatar(props: AvatarPrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      class={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        local.class
      )}
      {...others}
    />
  )
}

function AvatarImage(props: AvatarPrimitive.ImageProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      class={cn("aspect-square size-full", local.class)}
      {...others}
    />
  )
}

function AvatarFallback(props: AvatarPrimitive.FallbackProps) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      class={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        local.class
      )}
      {...others}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }
