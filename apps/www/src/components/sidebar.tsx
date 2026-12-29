import { createEffect, For, on, Show } from "solid-js"

import { ScrollArea } from "@/registry/default/ui/scroll-area"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/registry/default/ui/sidebar"
import { docGroups } from "../lib/docs"
import { href, path } from "../lib/router"
import { LogoLockup } from "./logo"

export const GETTING_STARTED = [
  { title: "Introduction", to: "/docs" },
  { title: "Installation", to: "/docs/installation" },
  { title: "Theming", to: "/docs/theming" },
  { title: "CLI", to: "/docs/cli" },
  { title: "Porting from shadcn", to: "/docs/porting" },
]

function NavGroup(props: { title: string; links: { title: string; to: string }[] }) {
  return (
    <SidebarGroup class="py-1">
      <SidebarGroupLabel class="text-foreground font-semibold">{props.title}</SidebarGroupLabel>
      <SidebarMenu class="gap-0.5">
        <For each={props.links}>
          {(l) => (
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={path() === l.to}
                class="text-muted-foreground data-[active=true]:text-accent-foreground"
                asChild={(p) => (
                  <a {...p()} href={href(l.to)} aria-current={path() === l.to ? "page" : undefined}>
                    <span>{l.title}</span>
                  </a>
                )}
              />
            </SidebarMenuItem>
          )}
        </For>
      </SidebarMenu>
    </SidebarGroup>
  )
}

/** Every docs link: guides, then the components grouped by category. */
function DocsNav(props: { home?: boolean }) {
  return (
    <nav aria-label="Docs">
      <Show when={props.home}>
        <NavGroup title="solark" links={[{ title: "Home", to: "/" }]} />
      </Show>
      <NavGroup title="Getting Started" links={GETTING_STARTED} />
      <For each={docGroups}>
        {(g) => (
          <NavGroup
            title={g.title}
            links={g.items.map((d) => ({ title: d.title, to: `/docs/components/${d.name}` }))}
          />
        )}
      </For>
    </nav>
  )
}

/**
 * Desktop: a static solark Sidebar in a column fixed under the header (no `left`, so it stays
 * beside the centred content column), scrolled by solark's ScrollArea. Below the md breakpoint
 * the same navigation renders in the Sidebar's Sheet instead (see MobileSidebar).
 */
export function DocsSidebar() {
  return (
    <div class="hidden w-60 shrink-0 md:block">
      <aside class="fixed top-14 bottom-0 w-60 border-r">
        <Sidebar collapsible="none" class="h-full w-full bg-transparent">
          <ScrollArea class="h-full">
            <div class="-ml-2 py-4 pr-3">
              <DocsNav />
            </div>
          </ScrollArea>
        </Sidebar>
      </aside>
    </div>
  )
}

/** Small screens only: the Sidebar's Sheet, opened by the SidebarTrigger in the header. */
export function MobileSidebar() {
  const { isMobile, setOpenMobile } = useSidebar()
  // Close the sheet once a link changes the page.
  createEffect(on(path, () => setOpenMobile(false), { defer: true }))
  return (
    <Show when={isMobile()}>
      <Sidebar>
        <SidebarHeader class="h-14 shrink-0 justify-center border-b px-4">
          <a href={href("/")} aria-label="solark home">
            <LogoLockup class="text-foreground h-6 w-auto" />
          </a>
        </SidebarHeader>
        <SidebarContent class="py-2">
          <DocsNav home />
        </SidebarContent>
      </Sidebar>
    </Show>
  )
}
