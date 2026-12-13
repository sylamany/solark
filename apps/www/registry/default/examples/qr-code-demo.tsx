import { QrCode, QrCodeOverlay } from "@/registry/default/ui/qr-code"

export default function QrCodeDemo() {
  return (
    // ecc "H" lets the code survive the logo covering its middle.
    <QrCode
      value="https://github.com/sylamany/solark"
      encoding={{ ecc: "H" }}
      class="size-40"
    >
      <QrCodeOverlay class="rounded-md bg-white p-1">
        <img src={import.meta.env.BASE_URL + "logo.svg"} alt="" class="size-6 rounded-sm" />
      </QrCodeOverlay>
    </QrCode>
  )
}
