import { Input } from "@/registry/default/ui/input"

export default function InputDisabled() {
  return (
    <div class="grid w-full max-w-sm gap-3">
      <Input disabled placeholder="Disabled" />
      <Input readOnly value="read-only@example.com" />
    </div>
  )
}
