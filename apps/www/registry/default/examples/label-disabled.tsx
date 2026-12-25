import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function LabelDisabled() {
  return (
    <div class="grid w-full max-w-sm gap-4">
      {/* A group with data-disabled="true" dims every Label inside it. */}
      <div class="group grid gap-2" data-disabled="true">
        <Label for="disabled-company">Company</Label>
        <Input id="disabled-company" disabled value="Acme Inc." />
      </div>
      {/* Or put the field first with class "peer"; flex-col-reverse keeps the label on top. */}
      <div class="flex flex-col-reverse gap-2">
        <Input id="disabled-team" class="peer" disabled value="Platform" />
        <Label for="disabled-team">Team</Label>
      </div>
    </div>
  )
}
