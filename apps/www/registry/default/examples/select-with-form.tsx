import { createSignal, For, Show } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Label } from "@/registry/default/ui/label"
import {
  createListCollection,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const europe = [
  { label: "London (GMT)", value: "europe/london" },
  { label: "Berlin (CET)", value: "europe/berlin" },
]
const america = [
  { label: "New York (EST)", value: "america/new_york" },
  { label: "Los Angeles (PST)", value: "america/los_angeles" },
  { label: "Honolulu (HST)", value: "pacific/honolulu", disabled: true },
]
const timezones = createListCollection({ items: [...europe, ...america] })

export default function SelectWithForm() {
  const [submitted, setSubmitted] = createSignal<string>()
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    setSubmitted(String(data.get("timezone")))
  }
  return (
    <form class="flex w-64 flex-col gap-3" onSubmit={onSubmit}>
      <Label for="timezone-trigger">Timezone</Label>
      <Select
        collection={timezones}
        name="timezone"
        defaultValue={["europe/berlin"]}
        ids={{ trigger: "timezone-trigger" }}
      >
        <SelectTrigger class="w-full">
          <SelectValue placeholder="Select a timezone" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <For each={europe}>
              {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
            </For>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Americas</SelectLabel>
            <For each={america}>
              {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
            </For>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button type="submit" class="w-fit">
        Save
      </Button>
      <Show when={submitted()}>
        <p class="text-muted-foreground text-sm">
          Submitted timezone=<span class="text-foreground font-mono">{submitted()}</span>
        </p>
      </Show>
    </form>
  )
}
