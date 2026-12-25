import { HomeIcon, InboxIcon, MenuIcon, SettingsIcon, UsersIcon } from "@lucide/solid"
import { For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { Button } from "@/registry/default/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet"

const links = [
  { label: "Home", icon: HomeIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "Team", icon: UsersIcon },
  { label: "Settings", icon: SettingsIcon },
]

export default function SheetNavigation() {
  return (
    <Sheet>
      <SheetTrigger
        asChild={(props) => <Button variant="outline" size="icon" aria-label="Open menu" {...props()} />}
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left" class="w-64">
        <SheetHeader>
          <SheetTitle>Acme Inc</SheetTitle>
        </SheetHeader>
        <nav class="flex flex-col gap-1 px-2">
          <For each={links}>
            {(link) => (
              <SheetClose
                asChild={(props) => (
                  <a
                    href="#"
                    class="hover:bg-accent hover:text-accent-foreground flex items-center gap-3 rounded-md px-2 py-2 text-sm [&_svg]:size-4"
                    {...props()}
                  />
                )}
              >
                <Dynamic component={link.icon} />
                {link.label}
              </SheetClose>
            )}
          </For>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
