import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupLabel,
} from "@/registry/default/ui/radio-group"

export default function RadioGroupHorizontal() {
  return (
    <div class="flex flex-col gap-3">
      <RadioGroup orientation="horizontal" defaultValue="md">
        <RadioGroupLabel class="w-full">Size</RadioGroupLabel>
        <RadioGroupItem value="sm">Small</RadioGroupItem>
        <RadioGroupItem value="md">Medium</RadioGroupItem>
        <RadioGroupItem value="lg">Large</RadioGroupItem>
        <RadioGroupItem value="xl" disabled>
          XL (sold out)
        </RadioGroupItem>
      </RadioGroup>
    </div>
  )
}
