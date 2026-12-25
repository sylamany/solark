import { Button } from "@/registry/default/ui/button"
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "@/registry/default/ui/floating-panel"

export default function FloatingPanelStatic() {
  return (
    <FloatingPanel
      draggable={false}
      resizable={false}
      defaultPosition={{ x: 24, y: 96 }}
      defaultSize={{ width: 280, height: 180 }}
    >
      <FloatingPanelTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Open help
      </FloatingPanelTrigger>
      <FloatingPanelContent>
        <FloatingPanelHeader>
          <FloatingPanelTitle>Keyboard shortcuts</FloatingPanelTitle>
        </FloatingPanelHeader>
        <FloatingPanelBody>
          <ul class="text-muted-foreground space-y-1">
            <li>Ctrl + K: search</li>
            <li>Ctrl + S: save</li>
            <li>Esc: close this panel</li>
          </ul>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}
