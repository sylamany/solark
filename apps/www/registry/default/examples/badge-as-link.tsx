import { ArrowUpRightIcon } from "@lucide/solid"

import { Badge } from "@/registry/default/ui/badge"

export default function BadgeAsLink() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Badge asChild={(props) => <a href="#/docs/changelog" {...props()} />}>
        New release <ArrowUpRightIcon />
      </Badge>
      <Badge variant="outline" asChild={(props) => <a href="#/docs/installation" {...props()} />}>
        Docs <ArrowUpRightIcon />
      </Badge>
    </div>
  )
}
