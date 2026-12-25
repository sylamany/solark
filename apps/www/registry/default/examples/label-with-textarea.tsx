import { Label } from "@/registry/default/ui/label"
import { Textarea } from "@/registry/default/ui/textarea"

export default function LabelWithTextarea() {
  return (
    <div class="grid w-full max-w-sm gap-2">
      <Label for="bio">Bio</Label>
      <Textarea id="bio" placeholder="Tell us about yourself" aria-describedby="bio-hint" />
      <p id="bio-hint" class="text-muted-foreground text-sm">
        Shown on your public profile.
      </p>
    </div>
  )
}
