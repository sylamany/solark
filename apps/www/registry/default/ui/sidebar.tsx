import { ark, type HTMLArkProps } from "@ark-ui/solid/factory"
import { cva, type VariantProps } from "class-variance-authority"
import { PanelLeftIcon } from "lucide-solid"
import {
  createContext,
  createSignal,
  Match,
  mergeProps,
  onCleanup,
  Show,
  splitProps,
  Switch,
  useContext,
  type Accessor,
  type ComponentProps,
  type JSX,
} from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { Button, type ButtonProps } from "@/registry/default/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/registry/default/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip"

const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"
// Matches Tailwind's md breakpoint, which the desktop sidebar uses to show itself.
const MOBILE_QUERY = "(max-width: 767px)"

type SidebarContextValue = {
  state: Accessor<"expanded" | "collapsed">
  open: Accessor<boolean>
  setOpen: (open: boolean) => void
  openMobile: Accessor<boolean>
  setOpenMobile: (open: boolean) => void
  isMobile: Accessor<boolean>
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextValue>()

function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.")
  return context
}

function createIsMobile() {
  if (typeof window === "undefined") return () => false
  const query = window.matchMedia(MOBILE_QUERY)
  const [isMobile, setIsMobile] = createSignal(query.matches)
  const onChange = () => setIsMobile(query.matches)
  query.addEventListener("change", onChange)
  onCleanup(() => query.removeEventListener("change", onChange))
  return isMobile
}

type SidebarProviderProps = Omit<ComponentProps<"div">, "style"> & {
  style?: JSX.CSSProperties
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function SidebarProvider(props: SidebarProviderProps) {
  const merged = mergeProps({ defaultOpen: true }, props)
  const [local, others] = splitProps(merged, [
    "class",
    "style",
    "children",
    "defaultOpen",
    "open",
    "onOpenChange",
  ])
  const isMobile = createIsMobile()
  const [openMobile, setOpenMobile] = createSignal(false)
  const [internalOpen, setInternalOpen] = createSignal(local.defaultOpen)
  const open = () => local.open ?? internalOpen()
  const setOpen = (value: boolean) => {
    setInternalOpen(value)
    local.onOpenChange?.(value)
  }
  const toggleSidebar = () =>
    isMobile() ? setOpenMobile(!openMobile()) : setOpen(!open())

  if (typeof window !== "undefined") {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    onCleanup(() => window.removeEventListener("keydown", onKeyDown))
  }

  const value: SidebarContextValue = {
    state: () => (open() ? "expanded" : "collapsed"),
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  }

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        style={{
          "--sidebar-width": SIDEBAR_WIDTH,
          "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
          ...local.style,
        }}
        class={cn("group/sidebar-wrapper flex min-h-svh w-full", local.class)}
        {...others}
      >
        {local.children}
      </div>
    </SidebarContext.Provider>
  )
}

type SidebarProps = ComponentProps<"div"> & {
  side?: "left" | "right"
  collapsible?: "offcanvas" | "icon" | "none"
}

function Sidebar(props: SidebarProps) {
  const merged = mergeProps(
    { side: "left" as const, collapsible: "offcanvas" as const },
    props
  )
  const [local, others] = splitProps(merged, [
    "class",
    "children",
    "side",
    "collapsible",
  ])
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  return (
    <Switch>
      <Match when={local.collapsible === "none"}>
        <div
          data-slot="sidebar"
          class={cn(
            "bg-background text-foreground flex h-full w-(--sidebar-width) flex-col",
            local.class
          )}
          {...others}
        >
          {local.children}
        </div>
      </Match>
      <Match when={isMobile()}>
        <Sheet
          open={openMobile()}
          onOpenChange={(details) => setOpenMobile(details.open)}
        >
          <SheetContent
            data-sidebar="sidebar"
            data-slot="sidebar"
            data-mobile="true"
            side={local.side}
            showCloseButton={false}
            class="bg-background text-foreground w-(--sidebar-width) p-0"
            style={{ "--sidebar-width": SIDEBAR_WIDTH_MOBILE }}
          >
            <SheetHeader class="sr-only">
              <SheetTitle>Sidebar</SheetTitle>
              <SheetDescription>Displays the mobile sidebar.</SheetDescription>
            </SheetHeader>
            <div class="flex h-full w-full flex-col">{local.children}</div>
          </SheetContent>
        </Sheet>
      </Match>
      <Match when={true}>
        <div
          class="group peer text-foreground hidden md:block"
          data-state={state()}
          data-collapsible={state() === "collapsed" ? local.collapsible : ""}
          data-side={local.side}
          data-slot="sidebar"
        >
          {/* Takes the sidebar's room in the page flow, so the content beside it moves over. */}
          <div
            data-slot="sidebar-gap"
            class="relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[collapsible=offcanvas]:w-0"
          />
          <div
            data-slot="sidebar-container"
            class={cn(
              "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear group-data-[collapsible=icon]:w-(--sidebar-width-icon) md:flex",
              local.side === "left"
                ? "left-0 border-r group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
                : "right-0 border-l group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
              local.class
            )}
            {...others}
          >
            <div
              data-sidebar="sidebar"
              data-slot="sidebar-inner"
              class="bg-background flex h-full w-full flex-col"
            >
              {local.children}
            </div>
          </div>
        </div>
      </Match>
    </Switch>
  )
}

function SidebarTrigger(props: ButtonProps) {
  const [local, others] = splitProps(props, ["class", "onClick"])
  const { toggleSidebar } = useSidebar()
  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      class={cn("size-7", local.class)}
      onClick={(event) => {
        if (typeof local.onClick === "function") local.onClick(event)
        toggleSidebar()
      }}
      {...others}
    >
      <PanelLeftIcon />
      <span class="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

function SidebarInset(props: ComponentProps<"main">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <main
      data-slot="sidebar-inset"
      class={cn("bg-background relative flex w-full flex-1 flex-col", local.class)}
      {...others}
    />
  )
}

function SidebarHeader(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      class={cn("flex flex-col gap-2 p-2", local.class)}
      {...others}
    />
  )
}

function SidebarFooter(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      class={cn("flex flex-col gap-2 p-2", local.class)}
      {...others}
    />
  )
}

function SidebarContent(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      class={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        local.class
      )}
      {...others}
    />
  )
}

function SidebarGroup(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      class={cn("relative flex w-full min-w-0 flex-col p-2", local.class)}
      {...others}
    />
  )
}

function SidebarGroupLabel(props: ComponentProps<"div">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <div
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      class={cn(
        "text-muted-foreground flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 [&>svg]:size-4 [&>svg]:shrink-0",
        local.class
      )}
      {...others}
    />
  )
}

function SidebarMenu(props: ComponentProps<"ul">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      class={cn("flex w-full min-w-0 flex-col gap-1", local.class)}
      {...others}
    />
  )
}

function SidebarMenuItem(props: ComponentProps<"li">) {
  const [local, others] = splitProps(props, ["class"])
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      class={cn("group/menu-item relative", local.class)}
      {...others}
    />
  )
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-ring transition-[width,height,padding] hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 active:bg-accent active:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-accent data-[active=true]:font-medium data-[active=true]:text-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

type SidebarMenuButtonProps = HTMLArkProps<"button"> &
  VariantProps<typeof sidebarMenuButtonVariants> & {
    isActive?: boolean
    /** Shown beside the button while the sidebar is collapsed to icons. */
    tooltip?: string
  }

function SidebarMenuButton(props: SidebarMenuButtonProps) {
  const [local, others] = splitProps(props, [
    "class",
    "size",
    "isActive",
    "tooltip",
    "asChild",
  ])
  const { isMobile, state } = useSidebar()
  const buttonProps = () => ({
    "data-slot": "sidebar-menu-button",
    "data-sidebar": "menu-button",
    "data-size": local.size ?? "default",
    "data-active": local.isActive ? "true" : undefined,
    class: cn(sidebarMenuButtonVariants({ size: local.size }), local.class),
  })

  return (
    <Show
      when={local.tooltip}
      fallback={<ark.button {...buttonProps()} {...others} asChild={local.asChild} />}
    >
      <Tooltip
        positioning={{ placement: "right" }}
        disabled={state() !== "collapsed" || isMobile()}
      >
        <TooltipTrigger
          {...buttonProps()}
          {...others}
          asChild={(triggerProps) => (
            <ark.button {...triggerProps()} asChild={local.asChild} />
          )}
        />
        <TooltipContent>{local.tooltip}</TooltipContent>
      </Tooltip>
    </Show>
  )
}

export {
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
  sidebarMenuButtonVariants,
  useSidebar,
}
export type { SidebarMenuButtonProps, SidebarProps, SidebarProviderProps }
