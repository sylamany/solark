import { QrCode as QrCodePrimitive } from "@ark-ui/solid/qr-code"
import { splitProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

/**
 * Size it with a class (`size-32`). Always black on white with a quiet zone, whatever the theme:
 * not every scanner reads inverted codes. Children go on top, e.g. a `QrCodeOverlay` logo.
 */
function QrCode(props: QrCodePrimitive.RootProps) {
  const [local, others] = splitProps(props, ["class", "children"])
  return (
    <QrCodePrimitive.Root
      data-slot="qr-code"
      role="img"
      aria-label={props.value ?? props.defaultValue}
      class={cn("size-32 rounded-md bg-white p-2", local.class)}
      {...others}
    >
      <QrCodePrimitive.Frame data-slot="qr-code-frame" class="size-full">
        <QrCodePrimitive.Pattern data-slot="qr-code-pattern" class="fill-black" />
      </QrCodePrimitive.Frame>
      {local.children}
    </QrCodePrimitive.Root>
  )
}

/**
 * Centered over the code, hiding the modules under it. Pair it with `encoding={{ ecc: "H" }}` on
 * `QrCode` (the default, "L", recovers only ~7%) and keep it under a fifth of the width.
 */
function QrCodeOverlay(props: QrCodePrimitive.OverlayProps) {
  return <QrCodePrimitive.Overlay data-slot="qr-code-overlay" {...props} />
}

export { QrCode, QrCodeOverlay }
