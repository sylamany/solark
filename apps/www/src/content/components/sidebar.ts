import type { ComponentContent } from "../types"

export default {
  examples: [
    {
      slug: "controlled",
      title: "Controlled",
      description: "Pass open and onOpenChange to SidebarProvider to drive the sidebar from outside it.",
    },
    {
      slug: "right",
      title: "Right side with a custom trigger",
      description: 'Set side="right" and build your own toggle with useSidebar.',
    },
    {
      slug: "static",
      title: "Non-collapsible",
      description: 'collapsible="none" renders a plain column. Also shows the lg and sm menu button sizes and asChild links.',
    },
  ],
  apiNotes: [
    "Sidebar is a composable layout, not an Ark UI component. Wrap the page in SidebarProvider, then place Sidebar and SidebarInset side by side.",
    "Below the md breakpoint the sidebar opens as a Sheet. Ctrl+B or Cmd+B toggles it. The examples add relative and absolute classes only to stay inside the preview box.",
  ],
  api: [
    {
      name: "SidebarProvider",
      description: "Holds the open state and wraps the sidebar and page content. Sets the --sidebar-width variables.",
      props: [
        { name: "defaultOpen", type: "boolean", default: "true", description: "Whether the desktop sidebar starts expanded." },
        { name: "open", type: "boolean", description: "Whether the desktop sidebar is expanded (controlled)." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the desktop sidebar expands or collapses." },
        { name: "style", type: "JSX.CSSProperties", description: 'Override CSS variables such as "--sidebar-width" (16rem) or "--sidebar-width-icon" (3rem).' },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
    {
      name: "Sidebar",
      description: "The sidebar panel. Fixed to the window on desktop, a Sheet on mobile.",
      props: [
        { name: "side", type: '"left" | "right"', default: '"left"', description: "The edge the sidebar sits on." },
        {
          name: "collapsible",
          type: '"offcanvas" | "icon" | "none"',
          default: '"offcanvas"',
          description: "How it collapses: slide out of view, shrink to icons, or never.",
        },
        { name: "class", type: "string", description: "Extra classes for the sidebar container, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-state", value: '"expanded" | "collapsed"' },
        { name: "data-collapsible", value: '"offcanvas" | "icon" while collapsed, empty while expanded' },
        { name: "data-side", value: '"left" | "right"' },
        { name: "data-mobile", value: '"true" when rendered as the mobile sheet' },
      ],
    },
    {
      name: "SidebarTrigger",
      description: "A ghost icon Button that toggles the sidebar. Accepts all Button props.",
      props: [
        { name: "onClick", type: "(event: MouseEvent) => void", description: "Runs before the sidebar toggles." },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
    },
    {
      name: "SidebarInset",
      description: "The main element beside the sidebar. It shifts over as the sidebar opens.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarHeader",
      description: "Sticky top area, e.g. for a logo or team switcher.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarFooter",
      description: "Sticky bottom area, e.g. for a user menu or settings.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarContent",
      description: "The scrollable middle area that holds groups.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarGroup",
      description: "A section of the sidebar.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarGroupLabel",
      description: "A small heading for a group. Fades out when the sidebar collapses to icons.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarMenu",
      description: "A list (ul) of menu items.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarMenuItem",
      description: "A list item (li) that holds a SidebarMenuButton.",
      props: [{ name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." }],
    },
    {
      name: "SidebarMenuButton",
      description: "A menu button with an icon and label. Shrinks to the icon when collapsed.",
      props: [
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"', description: "The button height." },
        { name: "isActive", type: "boolean", default: "false", description: "Highlights the button as the current page." },
        { name: "tooltip", type: "string", description: "Shown to the right of the button while the sidebar is collapsed to icons." },
        {
          name: "asChild",
          type: "(props: () => object) => JSX.Element",
          description: "Render a different element, such as a link, with the button's props.",
        },
        { name: "class", type: "string", description: "Extra classes, merged with tailwind-merge." },
      ],
      dataAttributes: [
        { name: "data-active", value: '"true" when isActive is set' },
        { name: "data-size", value: '"default" | "sm" | "lg"' },
      ],
    },
    {
      name: "sidebarMenuButtonVariants",
      description: "The class-variance-authority function behind SidebarMenuButton.",
      props: [{ name: "size", type: '"default" | "sm" | "lg"', default: '"default"', description: "Same as SidebarMenuButton's size." }],
    },
    {
      name: "useSidebar",
      description:
        "Reads the sidebar context. Call it inside SidebarProvider. Returns state(), open(), setOpen(open), openMobile(), setOpenMobile(open), isMobile() and toggleSidebar().",
    },
  ],
} satisfies ComponentContent
