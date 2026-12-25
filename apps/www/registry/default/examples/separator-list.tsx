import { For, Show } from "solid-js"

import { Separator } from "@/registry/default/ui/separator"

const settings = [
  { title: "Profile", description: "Your name, photo and bio." },
  { title: "Notifications", description: "Choose what we email you about." },
  { title: "Billing", description: "Plans, invoices and payment methods." },
]

export default function SeparatorList() {
  return (
    <div class="w-72 rounded-md border">
      <For each={settings}>
        {(item, i) => (
          <>
            <Show when={i() > 0}>
              <Separator />
            </Show>
            <div class="space-y-1 p-4">
              <h4 class="text-sm leading-none font-medium">{item.title}</h4>
              <p class="text-muted-foreground text-sm">{item.description}</p>
            </div>
          </>
        )}
      </For>
    </div>
  )
}
