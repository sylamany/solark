import { ArrowRightIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"

export default function ButtonDemo() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button>Button</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button size="icon" variant="outline" aria-label="Next">
        <ArrowRightIcon />
      </Button>
    </div>
  )
}
