import { For } from "solid-js"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/default/ui/navigation-menu"

const components = [
  { title: "Dialog", href: "#/docs/components/dialog", description: "A window over the page that asks for attention." },
  { title: "Menu", href: "#/docs/components/menu", description: "A list of actions or options, opened by a button." },
  { title: "Popover", href: "#/docs/components/popover", description: "Rich content in a floating panel, opened by a button." },
  { title: "Tabs", href: "#/docs/components/tabs", description: "Layered sections of content shown one at a time." },
]

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[300px] gap-2">
              <li>
                <NavigationMenuLink href="#/docs">
                  <div class="font-medium">Introduction</div>
                  <p class="text-muted-foreground line-clamp-2">Components built on Ark UI and Tailwind CSS.</p>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#/docs/installation">
                  <div class="font-medium">Installation</div>
                  <p class="text-muted-foreground line-clamp-2">Set up your project and add components.</p>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2">
              <For each={components}>
                {(c) => (
                  <li>
                    <NavigationMenuLink href={c.href}>
                      <div class="font-medium">{c.title}</div>
                      <p class="text-muted-foreground line-clamp-2">{c.description}</p>
                    </NavigationMenuLink>
                  </li>
                )}
              </For>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="cli">
          <NavigationMenuLink href="#/docs/cli" class={navigationMenuTriggerStyle()}>
            CLI
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
