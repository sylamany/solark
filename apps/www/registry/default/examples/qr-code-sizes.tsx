import { QrCode } from "@/registry/default/ui/qr-code"

export default function QrCodeSizes() {
  return (
    <div class="flex flex-wrap items-end justify-center gap-4">
      <QrCode value="https://example.com" class="size-16 rounded-sm border p-1" />
      <QrCode value="https://example.com" class="size-24 border" />
      <QrCode value="https://example.com" class="size-36 border" />
    </div>
  )
}
