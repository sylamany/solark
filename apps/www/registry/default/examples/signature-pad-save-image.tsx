import { createSignal, Show } from "solid-js"

import { SignaturePad, SignaturePadLabel } from "@/registry/default/ui/signature-pad"

export default function SignaturePadSaveImage() {
  const [image, setImage] = createSignal<string>()
  return (
    <div class="flex w-full max-w-sm flex-col gap-4">
      <SignaturePad onDrawEnd={(details) => details.getDataUrl("image/png").then(setImage)}>
        <SignaturePadLabel>Sign to preview the image</SignaturePadLabel>
      </SignaturePad>
      <Show
        when={image()}
        fallback={<p class="text-muted-foreground text-sm">Your signature will appear here.</p>}
      >
        {(src) => (
          <img src={src()} alt="Signature preview" class="h-20 w-fit rounded-md border bg-white p-1" />
        )}
      </Show>
    </div>
  )
}
