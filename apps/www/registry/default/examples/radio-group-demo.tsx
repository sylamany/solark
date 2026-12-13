import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupLabel,
} from "@/registry/default/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable">
      <RadioGroupLabel>Density</RadioGroupLabel>
      <RadioGroupItem value="default">Default</RadioGroupItem>
      <RadioGroupItem value="comfortable">Comfortable</RadioGroupItem>
      <RadioGroupItem value="compact">Compact</RadioGroupItem>
      <RadioGroupItem value="custom" disabled>
        Custom
      </RadioGroupItem>
    </RadioGroup>
  )
}
