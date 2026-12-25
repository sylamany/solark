import { BoldIcon, ItalicIcon, UnderlineIcon } from "@lucide/solid"
import { For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { Button } from "@/registry/default/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip"

const tools = [
  { label: "Bold", shortcut: "Ctrl+B", icon: BoldIcon },
  { label: "Italic", shortcut: "Ctrl+I", icon: ItalicIcon },
  { label: "Underline", shortcut: "Ctrl+U", icon: UnderlineIcon },
]

export default function TooltipIconButton() {
  return (
    <div class="flex items-center gap-1 rounded-md border p-1">
      <For each={tools}>
        {(tool) => (
          <Tooltip>
            <TooltipTrigger
              asChild={(props) => <Button variant="ghost" size="icon" aria-label={tool.label} {...props()} />}
            >
              <Dynamic component={tool.icon} />
            </TooltipTrigger>
            <TooltipContent>
              {tool.label} <span class="opacity-70">{tool.shortcut}</span>
            </TooltipContent>
          </Tooltip>
        )}
      </For>
    </div>
  )
}
