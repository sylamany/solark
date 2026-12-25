import { SignaturePad, SignaturePadLabel } from "@/registry/default/ui/signature-pad"

export default function SignaturePadDisabled() {
  return (
    <SignaturePad class="max-w-sm" disabled>
      <SignaturePadLabel>Signing is locked until you accept the terms</SignaturePadLabel>
    </SignaturePad>
  )
}
