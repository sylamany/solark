import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelRequired() {
  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="full-name">
        Full name
        <span class="text-destructive" aria-hidden="true">
          *
        </span>
      </Label>
      <Input id="full-name" required placeholder="Sam Lee" />
    </div>
  )
}
