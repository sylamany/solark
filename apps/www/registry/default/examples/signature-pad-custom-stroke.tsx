import { SignaturePad, SignaturePadLabel } from "@/registry/default/ui/signature-pad"

export default function SignaturePadCustomStroke() {
  return (
    <SignaturePad class="max-w-sm" drawing={{ fill: "#2563eb", size: 4, simulatePressure: false }}>
      <SignaturePadLabel>Initials (blue ink)</SignaturePadLabel>
    </SignaturePad>
  )
}
