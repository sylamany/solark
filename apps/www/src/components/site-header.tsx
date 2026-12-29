import { MoonIcon, PaletteIcon, SunIcon } from "lucide-solid"
import { For } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { Button, buttonVariants } from "@/registry/default/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/default/ui/popover"
import { SidebarTrigger } from "@/registry/default/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/default/ui/tooltip"
import { href, path } from "../lib/router"
import { baseColor, baseColors, mode, setBaseColor, setMode, themeSwatch } from "../lib/theme"
import { LogoLockup } from "./logo"
import { SearchDialog } from "./search-dialog"

const NAV = [
  { label: "Docs", to: "/docs" },
  { label: "Components", to: "/docs/components/accordion" },
  { label: "Themes", to: "/docs/theming" },
  { label: "CLI", to: "/docs/cli" },
]

export function ThemePicker() {
  return (
    <Popover positioning={{ placement: "bottom-end" }}>
      <PopoverTrigger
        asChild={(props) => <Button variant="ghost" size="icon" aria-label="Base color" {...props()} />}
      >
        <PaletteIcon />
      </PopoverTrigger>
      <PopoverContent class="w-72">
        <div class="space-y-1">
          <h4 class="text-sm font-medium">Base color</h4>
          <p class="text-muted-foreground text-xs">
            The same themes <code class="font-mono">solark init --base-color</code> installs.
          </p>
        </div>
        <div class="mt-3 grid grid-cols-3 gap-2">
          <For each={baseColors}>
            {(c) => (
              <Button
                variant="outline"
                size="sm"
                class={cn("justify-start gap-1.5 px-2.5 capitalize", baseColor() === c && "ring-primary ring-2")}
                onClick={() => setBaseColor(c)}
              >
                <span
                  class="size-3.5 shrink-0 rounded-full border"
                  style={{ background: themeSwatch(c, "muted-foreground") }}
                />
                {c}
              </Button>
            )}
          </For>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function ModeToggle() {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild={(props) => (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle dark mode"
            {...props()}
            onClick={() => setMode(mode() === "dark" ? "light" : "dark")}
          />
        )}
      >
        {mode() === "dark" ? <SunIcon /> : <MoonIcon />}
      </TooltipTrigger>
      <TooltipContent>{mode() === "dark" ? "Light mode" : "Dark mode"}</TooltipContent>
    </Tooltip>
  )
}

export function SiteHeader() {
  const active = (to: string) =>
    to === "/docs" ? path() === "/docs" || path() === "/docs/installation" : path().startsWith(to.replace(/\/accordion$/, ""))
  return (
    <header class="bg-background/90 sticky top-0 z-40 w-full border-b backdrop-blur">
      <div class="mx-auto flex h-14 max-w-screen-2xl items-center gap-2 px-4 md:gap-6 md:px-8">
        <SidebarTrigger aria-label="Open menu" class="-ml-1 size-9 md:hidden [&_svg]:size-5" />
        <a href={href("/")} class="flex items-center" aria-label="solark home">
          <LogoLockup class="text-foreground h-6 w-auto" />
        </a>
        <nav class="hidden items-center gap-5 text-sm md:flex">
          <For each={NAV}>
            {(n) => (
              <a
                href={href(n.to)}
                class={cn(
                  "transition-colors hover:text-foreground",
                  active(n.to) ? "text-foreground font-medium" : "text-muted-foreground"
                )}
              >
                {n.label}
              </a>
            )}
          </For>
        </nav>
        <div class="ml-auto flex items-center gap-1">
          <SearchDialog />
          <ThemePicker />
          <ModeToggle />
          <a
            href="https://github.com/sylamany/solark"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            class={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            {/* lucide dropped brand icons; GitHub mark inlined */}
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}
