import { Textarea } from "@/registry/default/ui/textarea"

export default function TextareaDisabled() {
  return (
    <Textarea
      class="max-w-sm"
      disabled
      value="Comments are closed for this post."
    />
  )
}
