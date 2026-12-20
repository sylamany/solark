import { For } from "solid-js"

import { QrCode } from "@/registry/default/ui/qr-code"

const levels = ["L", "M", "Q", "H"] as const

export default function QrCodeErrorCorrection() {
  return (
    // Higher levels survive more damage but need more modules for the same content.
    <div class="flex flex-wrap justify-center gap-4">
      <For each={levels}>
        {(ecc) => (
          <div class="flex flex-col items-center gap-2">
            <QrCode value="https://example.com" encoding={{ ecc }} class="size-24 border" />
            <span class="text-muted-foreground text-xs">ecc "{ecc}"</span>
          </div>
        )}
      </For>
    </div>
  )
}
