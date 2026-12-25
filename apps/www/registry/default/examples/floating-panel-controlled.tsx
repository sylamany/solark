import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
} from "@/registry/default/ui/floating-panel"

export default function FloatingPanelControlled() {
  const [open, setOpen] = createSignal(false)

  return (
    <div class="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(!open())}>
        {open() ? "Hide inspector" : "Show inspector"}
      </Button>
      <p class="text-muted-foreground text-sm">Panel is {open() ? "open" : "closed"}.</p>
      <FloatingPanel
        open={open()}
        onOpenChange={(e) => setOpen(e.open)}
        defaultSize={{ width: 300, height: 200 }}
      >
        <FloatingPanelContent>
          <FloatingPanelHeader>
            <FloatingPanelTitle>Inspector</FloatingPanelTitle>
          </FloatingPanelHeader>
          <FloatingPanelBody>
            Opened from your own state. Closing it with the X button or Escape updates that state
            through onOpenChange.
          </FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>
    </div>
  )
}
