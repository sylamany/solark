import { createSignal, For, onCleanup, onSettled } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { docs } from "../lib/docs"
import { href, path } from "../lib/router"

export const GETTING_STARTED = [
  { title: "Introduction", to: "/docs" },
  { title: "Installation", to: "/docs/installation" },
  { title: "Theming", to: "/docs/theming" },
  { title: "CLI", to: "/docs/cli" },
  { title: "Porting from shadcn", to: "/docs/porting" },
]

function Link(props: { to: string; title: string }) {
  return (
    <a
      href={href(props.to)}
      class={cn(
        "hover:bg-accent hover:text-accent-foreground block rounded-md px-2 py-1.5 text-sm transition-colors",
        path() === props.to ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground"
      )}
    >
      {props.title}
    </a>
  )
}

export function Sidebar() {
  // True while part of the list is out of view below; shows the bottom fade.
  const [more, setMore] = createSignal(false)
  let list!: HTMLDivElement
  const update = () => setMore(list.scrollTop + list.clientHeight < list.scrollHeight - 1)
  onSettled(() => {
    update()
    // Fires when the window resizes.
    const observer = new ResizeObserver(update)
    observer.observe(list)
    onCleanup(() => observer.disconnect())
  })

  return (
    // Fixed to the window, beside the content column (whose footer stays out from under it).
    // The outer div keeps the column's space; with no `left`, the fixed aside stays where it
    // sits in the layout horizontally.
    <div class="hidden w-60 shrink-0 md:block">
      <aside class="fixed top-14 bottom-0 w-60 border-r">
        <div ref={list} onScroll={update} class="sidebar-scroll h-full overflow-y-auto py-6 pr-4">
          <h4 class="mb-1 px-2 text-sm font-semibold">Getting Started</h4>
          <For each={GETTING_STARTED}>{(l) => <Link {...l} />}</For>
          <h4 class="mt-6 mb-1 px-2 text-sm font-semibold">Components</h4>
          <For each={docs}>{(d) => <Link to={`/docs/components/${d.name}`} title={d.title} />}</For>
        </div>
        {/* Fade over the cut-off edge so it's clear the list continues (stops short of the scrollbar). */}
        <div
          aria-hidden="true"
          class={cn(
            "from-background pointer-events-none absolute bottom-0 left-0 right-3 h-16 bg-linear-to-t to-transparent transition-opacity duration-200",
            more() ? "opacity-100" : "opacity-0"
          )}
        />
      </aside>
    </div>
  )
}
