import { PlusIcon } from "@lucide/solid"

import { Button } from "@/registry/default/ui/button"

export default function ButtonSizes() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
    </div>
  )
}
