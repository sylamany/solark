import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"

export default function InputFile() {
  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="avatar">Avatar</Label>
      <Input id="avatar" type="file" accept="image/*" />
    </div>
  )
}
