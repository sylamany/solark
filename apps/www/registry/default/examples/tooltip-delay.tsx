import { Button } from "@/registry/default/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip"

export default function TooltipDelay() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
          Instant
        </TooltipTrigger>
        <TooltipContent>Opens right away</TooltipContent>
      </Tooltip>
      <Tooltip openDelay={700} closeDelay={300}>
        <TooltipTrigger asChild={(props) => <Button variant="outline" {...props()} />}>
          Delayed
        </TooltipTrigger>
        <TooltipContent>Opens after 700 ms</TooltipContent>
      </Tooltip>
    </div>
  )
}
