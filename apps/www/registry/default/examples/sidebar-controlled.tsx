import { FileTextIcon, InboxIcon, SendIcon, Trash2Icon } from "@lucide/solid"
import { createSignal, For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { Button } from "@/registry/default/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/default/ui/sidebar"

const folders = [
  { title: "Inbox", icon: InboxIcon },
  { title: "Drafts", icon: FileTextIcon },
  { title: "Sent", icon: SendIcon },
  { title: "Trash", icon: Trash2Icon },
]

export default function SidebarControlled() {
  const [open, setOpen] = createSignal(true)
  return (
    <div class="flex w-full max-w-xl flex-col gap-3">
      <div class="flex items-center gap-3">
        <Button size="sm" variant="outline" onClick={() => setOpen(!open())}>
          {open() ? "Collapse" : "Expand"} sidebar
        </Button>
        <span class="text-muted-foreground text-sm">open: {String(open())}</span>
      </div>
      {/* Preview-only classes keep the sidebar inside this box. */}
      <SidebarProvider
        open={open()}
        onOpenChange={setOpen}
        class="relative h-72 min-h-0 w-full overflow-hidden rounded-lg border"
      >
        <Sidebar collapsible="icon" class="absolute h-full">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Mail</SidebarGroupLabel>
              <SidebarMenu>
                <For each={folders}>
                  {(folder, i) => (
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive={i() === 0} tooltip={folder.title}>
                        <Dynamic component={folder.icon} />
                        <span>{folder.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </For>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <p class="text-muted-foreground p-4 text-sm">
            The open state lives outside the provider, so any control can drive it. Ctrl+B still
            works and reports back through onOpenChange.
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
