import { AlignCenterIcon, AlignLeftIcon, BoldIcon, ItalicIcon, UnderlineIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"
import { Separator } from "@/registry/default/ui/separator"

export default function SeparatorToolbar() {
  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      class="flex h-10 items-center gap-1 rounded-md border p-1"
    >
      <Button variant="ghost" size="icon" class="size-8" aria-label="Bold">
        <BoldIcon />
      </Button>
      <Button variant="ghost" size="icon" class="size-8" aria-label="Italic">
        <ItalicIcon />
      </Button>
      <Button variant="ghost" size="icon" class="size-8" aria-label="Underline">
        <UnderlineIcon />
      </Button>
      <Separator orientation="vertical" decorative={false} class="mx-1 h-5" />
      <Button variant="ghost" size="icon" class="size-8" aria-label="Align left">
        <AlignLeftIcon />
      </Button>
      <Button variant="ghost" size="icon" class="size-8" aria-label="Align center">
        <AlignCenterIcon />
      </Button>
    </div>
  )
}
