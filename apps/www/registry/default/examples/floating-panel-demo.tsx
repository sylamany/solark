import { Button } from "@/registry/default/ui/button"
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "@/registry/default/ui/floating-panel"

export default function FloatingPanelDemo() {
  return (
    <FloatingPanel defaultSize={{ width: 320, height: 220 }}>
      <FloatingPanelTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Open notes
      </FloatingPanelTrigger>
      <FloatingPanelContent>
        <FloatingPanelHeader>
          <FloatingPanelTitle>Notes</FloatingPanelTitle>
        </FloatingPanelHeader>
        <FloatingPanelBody>
          Drag the header to move this panel, pull an edge or corner to resize it, and use the
          buttons to minimize or maximize it. The page underneath stays usable.
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}
