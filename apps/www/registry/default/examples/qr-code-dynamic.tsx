import { createSignal } from "solid-js"

import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import { QrCode } from "@/registry/default/ui/qr-code"

export default function QrCodeDynamic() {
  const [value, setValue] = createSignal("https://example.com")
  return (
    <div class="flex flex-col items-center gap-4">
      <QrCode value={value()} class="size-36 border" />
      <div class="grid w-64 gap-2">
        <Label for="qr-value">Content</Label>
        <Input id="qr-value" value={value()} onInput={(e) => setValue(e.currentTarget.value)} />
      </div>
    </div>
  )
}
