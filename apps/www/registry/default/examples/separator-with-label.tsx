import { Separator } from "@/registry/default/ui/separator"

export default function SeparatorWithLabel() {
  return (
    <div class="flex w-72 items-center gap-3">
      <Separator class="flex-1" />
      <span class="text-muted-foreground text-xs uppercase">Or continue with</span>
      <Separator class="flex-1" />
    </div>
  )
}
