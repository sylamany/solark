import { Button } from "@/registry/default/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
        Hover
      </TooltipTrigger>
      <TooltipContent>Add to library</TooltipContent>
    </Tooltip>
  )
}
