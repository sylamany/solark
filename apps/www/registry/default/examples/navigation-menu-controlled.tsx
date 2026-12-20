import { createSignal } from "solid-js"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/default/ui/navigation-menu"

export default function NavigationMenuControlled() {
  const [value, setValue] = createSignal("")
  return (
    <div class="flex flex-col items-center gap-3">
      <p class="text-muted-foreground text-sm">Open: {value() || "none"}</p>
      {/* disableHoverTrigger: items open on click only. */}
      <NavigationMenu value={value()} onValueChange={(d) => setValue(d.value)} disableHoverTrigger>
        <NavigationMenuList>
          <NavigationMenuItem value="products">
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul class="grid w-[220px] gap-1">
                <li>
                  <NavigationMenuLink href="#">
                    <div class="font-medium">Analytics</div>
                    <p class="text-muted-foreground">Track every visit.</p>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#">
                    <div class="font-medium">Automation</div>
                    <p class="text-muted-foreground">Run workflows on events.</p>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="pricing">
            <NavigationMenuTrigger>Pricing</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul class="grid w-[180px] gap-1">
                <li>
                  <NavigationMenuLink href="#">Plans</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#">Enterprise</NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
