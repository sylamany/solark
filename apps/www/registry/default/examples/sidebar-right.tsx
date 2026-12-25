import { BellIcon, CalendarIcon, ListTodoIcon, PanelRightIcon } from "@lucide/solid"
import { For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { Button } from "@/registry/default/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/registry/default/ui/sidebar"

const panels = [
  { title: "Notifications", icon: BellIcon },
  { title: "Calendar", icon: CalendarIcon },
  { title: "Tasks", icon: ListTodoIcon },
]

// A custom trigger: useSidebar works anywhere inside SidebarProvider.
function DetailsToggle() {
  const sidebar = useSidebar()
  return (
    <Button variant="outline" size="sm" onClick={() => sidebar.toggleSidebar()}>
      <PanelRightIcon />
      {sidebar.state() === "expanded" ? "Hide details" : "Show details"}
    </Button>
  )
}

export default function SidebarRight() {
  return (
    // Preview-only classes keep the sidebar inside this box.
    <SidebarProvider class="relative h-72 min-h-0 w-full max-w-xl overflow-hidden rounded-lg border">
      <SidebarInset>
        <header class="flex h-12 items-center justify-between gap-2 border-b px-3">
          <span class="text-sm font-medium">Project</span>
          <DetailsToggle />
        </header>
        <p class="text-muted-foreground p-4 text-sm">
          The sidebar sits on the right and slides fully out of view when closed.
        </p>
      </SidebarInset>
      <Sidebar side="right" class="absolute h-full">
        <SidebarHeader>
          <span class="px-2 font-semibold">Details</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Panels</SidebarGroupLabel>
            <SidebarMenu>
              <For each={panels}>
                {(panel) => (
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Dynamic component={panel.icon} />
                      <span>{panel.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </For>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
