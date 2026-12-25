import {
  BookOpenIcon,
  ChevronsUpDownIcon,
  CircleHelpIcon,
  CodeIcon,
  GalleryVerticalEndIcon,
  RocketIcon,
} from "@lucide/solid"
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
} from "@/registry/default/ui/sidebar"

const docs = [
  { title: "Getting started", icon: RocketIcon },
  { title: "Components", icon: CodeIcon },
  { title: "Guides", icon: BookOpenIcon },
]

export default function SidebarStatic() {
  return (
    <SidebarProvider class="h-80 min-h-0 w-full max-w-xl overflow-hidden rounded-lg border">
      <Sidebar collapsible="none" class="border-r">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg">
                <div class="bg-primary text-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEndIcon class="size-4" />
                </div>
                <div class="grid flex-1 text-left leading-tight">
                  <span class="truncate font-medium">Documentation</span>
                  <span class="text-muted-foreground truncate text-xs">v2.1.0</span>
                </div>
                <ChevronsUpDownIcon class="ml-auto" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Docs</SidebarGroupLabel>
            <SidebarMenu>
              <For each={docs}>
                {(doc, i) => (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={i() === 1}
                      asChild={(props) => <a href="#" {...props()} />}
                    >
                      <Dynamic component={doc.icon} />
                      <span>{doc.title}</span>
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
              <SidebarMenuButton size="sm">
                <CircleHelpIcon />
                <span>Help &amp; feedback</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <p class="text-muted-foreground p-4 text-sm">
          With collapsible="none" the sidebar is a plain column: no toggling, no mobile sheet.
        </p>
      </SidebarInset>
    </SidebarProvider>
  )
}
