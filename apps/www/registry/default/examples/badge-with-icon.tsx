import { AlertCircleIcon, BadgeCheckIcon, ClockIcon } from "@lucide/solid"

import { Badge } from "@/registry/default/ui/badge"

export default function BadgeWithIcon() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Badge class="bg-emerald-600 text-white">
        <BadgeCheckIcon /> Verified
      </Badge>
      <Badge variant="secondary">
        <ClockIcon /> Pending
      </Badge>
      <Badge variant="destructive">
        <AlertCircleIcon /> Failed
      </Badge>
    </div>
  )
}
