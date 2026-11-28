import { Separator } from "@/registry/default/ui/separator"

export default function SeparatorDemo() {
  return (
    <div>
      <div class="space-y-1">
        <h4 class="text-sm leading-none font-medium">Ark UI primitives</h4>
        <p class="text-muted-foreground text-sm">Accessible building blocks for SolidJS.</p>
      </div>
      <Separator class="my-4" />
      <div class="flex h-5 items-center gap-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  )
}
