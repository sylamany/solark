import { BookOpenIcon, LifeBuoyIcon, MessageCircleIcon } from "@lucide/solid"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/default/ui/navigation-menu"

export default function NavigationMenuWithoutViewport() {
  return (
    // viewport={false}: each item's content opens right under its own trigger.
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[200px] gap-1">
              <li>
                <NavigationMenuLink href="#" class="flex-row items-center gap-2">
                  <BookOpenIcon /> Documentation
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" class="flex-row items-center gap-2">
                  <MessageCircleIcon /> Community
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#" class="flex-row items-center gap-2">
                  <LifeBuoyIcon /> Support
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="company">
          <NavigationMenuTrigger>Company</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[160px] gap-1">
              <li>
                <NavigationMenuLink href="#">About</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Careers</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Blog</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
