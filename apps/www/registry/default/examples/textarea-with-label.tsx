import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaWithLabel() {
  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="textarea-bio">Bio</Label>
      <Textarea id="textarea-bio" placeholder="Tell us a little about yourself" />
      <p class="text-muted-foreground text-sm">Shown on your public profile.</p>
    </div>
  )
}
