import { Dialog as DialogPrimitive } from "@ark-ui/solid/dialog"
import { MenuIcon, XIcon } from "lucide-solid"
import { createEffect, createSignal, For, on } from "solid-js"
import { Portal } from "solid-js/web"

import { cn } from "@/registry/default/lib/utils"
import { docs } from "../lib/docs"
import { href, path } from "../lib/router"
import { LogoLockup } from "./logo"
import { GETTING_STARTED } from "./sidebar"

function NavLink(props: { to: string; title: string }) {
  return (
    <a
      href={href(props.to)}
      class={cn(
        "hover:bg-accent hover:text-accent-foreground block rounded-md px-2 py-2 text-sm transition-colors",
        path() === props.to ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground"
      )}
    >
      {props.title}
    </a>
  )
}

/** Menu button + slide-in panel with all site navigation; only shown below the md breakpoint. */
export function MobileNav() {
  const [open, setOpen] = createSignal(false)
  // Close the panel once a link changes the page.
  createEffect(on(path, () => setOpen(false), { defer: true }))

  return (
    <DialogPrimitive.Root open={open()} onOpenChange={(d) => setOpen(d.open)}>
      <DialogPrimitive.Trigger
        aria-label="Open menu"
        class="hover:bg-accent -ml-2 inline-flex size-9 items-center justify-center rounded-md transition-colors md:hidden [&_svg]:size-5"
      >
        <MenuIcon />
      </DialogPrimitive.Trigger>
      <Portal>
        <DialogPrimitive.Backdrop class="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50 md:hidden" />
        <DialogPrimitive.Positioner class="fixed inset-y-0 left-0 z-50 flex md:hidden">
          <DialogPrimitive.Content class="bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left flex h-full w-[min(20rem,85vw)] flex-col border-r shadow-lg duration-200 outline-none">
            <div class="flex h-14 shrink-0 items-center justify-between border-b px-4">
              <a href={href("/")} aria-label="solark home" onClick={() => setOpen(false)}>
                <LogoLockup class="text-foreground h-6 w-auto" />
              </a>
              <DialogPrimitive.CloseTrigger
                aria-label="Close menu"
                class="hover:bg-accent -mr-2 inline-flex size-9 items-center justify-center rounded-md transition-colors [&_svg]:size-5"
              >
                <XIcon />
              </DialogPrimitive.CloseTrigger>
            </div>
            <DialogPrimitive.Title class="sr-only">Site navigation</DialogPrimitive.Title>
            <nav
              class="flex-1 overflow-y-auto px-2 py-4"
              onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}
            >
              <NavLink to="/" title="Home" />
              <h4 class="mt-4 mb-1 px-2 text-sm font-semibold">Getting Started</h4>
              <For each={GETTING_STARTED}>{(l) => <NavLink {...l} />}</For>
              <h4 class="mt-4 mb-1 px-2 text-sm font-semibold">Components</h4>
              <For each={docs}>{(d) => <NavLink to={`/docs/components/${d.name}`} title={d.title} />}</For>
            </nav>
          </DialogPrimitive.Content>
        </DialogPrimitive.Positioner>
      </Portal>
    </DialogPrimitive.Root>
  )
}
