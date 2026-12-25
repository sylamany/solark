import { Badge } from "@/registry/default/ui/badge"

export default function BadgeCounter() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Badge class="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">8</Badge>
      <Badge variant="destructive" class="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
        99
      </Badge>
      <Badge variant="outline" class="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
        20+
      </Badge>
    </div>
  )
}
