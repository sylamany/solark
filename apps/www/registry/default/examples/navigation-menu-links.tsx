import { createSignal, For } from "solid-js"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/registry/default/ui/navigation-menu"

const links = ["Overview", "Customers", "Products", "Settings"]

export default function NavigationMenuLinks() {
  const [current, setCurrent] = createSignal("Overview")
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <For each={links}>
          {(link) => (
            <NavigationMenuItem value={link}>
              {/* current sets data-current and aria-current="page" on the link. */}
              <NavigationMenuLink
                href="#"
                current={current() === link}
                onClick={(e) => {
                  e.preventDefault()
                  setCurrent(link)
                }}
                class={navigationMenuTriggerStyle()}
              >
                {link}
              </NavigationMenuLink>
            </NavigationMenuItem>
          )}
        </For>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
