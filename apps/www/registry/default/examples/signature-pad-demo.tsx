import { SignaturePad, SignaturePadLabel } from "@/registry/default/ui/signature-pad"

export default function SignaturePadDemo() {
  return (
    <SignaturePad class="max-w-sm">
      <SignaturePadLabel>Sign below</SignaturePadLabel>
    </SignaturePad>
  )
}
