import { createSignal, For } from "solid-js"

import { Checkbox, CheckboxLabel } from "@/registry/default/ui/checkbox"

const toppings = ["Cheese", "Mushrooms", "Olives"]

export default function CheckboxIndeterminate() {
  const [selected, setSelected] = createSignal<string[]>(["Cheese"])
  const all = () =>
    selected().length === toppings.length ? true : selected().length > 0 ? "indeterminate" : false
  const toggle = (item: string, on: boolean) =>
    setSelected((prev) => (on ? [...prev, item] : prev.filter((t) => t !== item)))

  return (
    <div class="flex flex-col gap-3">
      <Checkbox
        checked={all()}
        onCheckedChange={(details) => setSelected(details.checked === true ? [...toppings] : [])}
      >
        <CheckboxLabel>All toppings</CheckboxLabel>
      </Checkbox>
      <div class="flex flex-col gap-3 pl-6">
        <For each={toppings}>
          {(item) => (
            <Checkbox
              checked={selected().includes(item)}
              onCheckedChange={(details) => toggle(item, details.checked === true)}
            >
              <CheckboxLabel>{item}</CheckboxLabel>
            </Checkbox>
          )}
        </For>
      </div>
    </div>
  )
}
