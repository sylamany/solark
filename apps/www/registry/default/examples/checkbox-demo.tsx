import { Checkbox, CheckboxLabel } from "@/registry/default/ui/checkbox"

export default function CheckboxDemo() {
  return (
    <div class="flex flex-col gap-4">
      <Checkbox>
        <CheckboxLabel>Accept terms and conditions</CheckboxLabel>
      </Checkbox>
      <Checkbox defaultChecked>
        <CheckboxLabel>Send me product updates</CheckboxLabel>
      </Checkbox>
      <Checkbox disabled>
        <CheckboxLabel>Disabled</CheckboxLabel>
      </Checkbox>
    </div>
  )
}
