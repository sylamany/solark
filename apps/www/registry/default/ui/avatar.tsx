import { Avatar as AvatarPrimitive } from "@ark-ui/solid/avatar"
import { omit } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

function Avatar(props: AvatarPrimitive.RootProps) {
  const others = omit(props, "class")
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      class={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        props.class
      )}
      {...others}
    />
  )
}

function AvatarImage(props: AvatarPrimitive.ImageProps) {
  const others = omit(props, "class")
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      class={cn("aspect-square size-full", props.class)}
      {...others}
    />
  )
}

function AvatarFallback(props: AvatarPrimitive.FallbackProps) {
  const others = omit(props, "class")
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      class={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        props.class
      )}
      {...others}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }
