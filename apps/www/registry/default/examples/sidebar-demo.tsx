import { HomeIcon, InboxIcon, SearchIcon, SettingsIcon } from "@lucide/solid"
import { For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"

const items = [
  { title: "Home", icon: HomeIcon },
  { title: "Inbox", icon: InboxIcon },
  { title: "Search", icon: SearchIcon },
]

export default function SidebarDemo() {
  return (
    // In an app, drop these classes: the sidebar is fixed to the window by default.
    // Here it stays inside the preview box.
    <SidebarProvider class="relative h-80 min-h-0 w-full max-w-xl overflow-hidden rounded-lg border">
      <Sidebar collapsible="icon" class="absolute h-full">
        <SidebarHeader>
          <span class="truncate px-2 font-semibold group-data-[collapsible=icon]:hidden">
            Acme Inc
          </span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarMenu>
              <For each={items}>
                {(item, i) => (
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive={i() === 0} tooltip={item.title}>
                      <Dynamic component={item.icon} />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </For>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header class="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <span class="text-sm font-medium">Dashboard</span>
        </header>
        <p class="text-muted-foreground p-4 text-sm">
          Press the button or Ctrl+B to toggle the sidebar.
        </p>
      </SidebarInset>
    </SidebarProvider>
  )
}
