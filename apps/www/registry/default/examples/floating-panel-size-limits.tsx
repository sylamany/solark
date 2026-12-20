import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "@/registry/default/ui/floating-panel"

export default function FloatingPanelSizeLimits() {
  const [size, setSize] = createSignal({ width: 320, height: 240 })

  return (
    <FloatingPanel
      size={size()}
      onSizeChange={(e) => setSize(e.size)}
      minSize={{ width: 240, height: 160 }}
      maxSize={{ width: 520, height: 400 }}
    >
      <FloatingPanelTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Open preview
      </FloatingPanelTrigger>
      <FloatingPanelContent>
        <FloatingPanelHeader>
          <FloatingPanelTitle>Preview</FloatingPanelTitle>
        </FloatingPanelHeader>
        <FloatingPanelBody class="flex flex-col items-center justify-center gap-1">
          <span class="font-mono text-lg">
            {Math.round(size().width)} × {Math.round(size().height)}
          </span>
          <span class="text-muted-foreground text-xs">Resizes between 240×160 and 520×400.</span>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}
