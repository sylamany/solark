import { createSignal, For, onCleanup, onMount } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { ScrollArea } from "@/registry/default/ui/scroll-area"

export interface TocItem {
  id: string
  title: string
  /** 0 = section (h2), 1 = sub-heading (h3). */
  depth: 0 | 1
}

/**
 * "On this page" for wide screens. Links scroll in place rather than using `#id` hrefs, because
 * the site's hash router owns the URL hash. The heading nearest the top of the viewport is marked.
 */
export function TableOfContents(props: { items: TocItem[] }) {
  const [active, setActive] = createSignal(props.items[0]?.id)

  onMount(() => {
    const update = () => {
      let current = props.items[0]?.id
      for (const item of props.items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top < 120) current = item.id
      }
      setActive(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    onCleanup(() => window.removeEventListener("scroll", update))
  })

  const go = (event: MouseEvent, id: string) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setActive(id)
  }

  return (
    <nav aria-label="On this page" class="text-sm">
      <p class="mb-2 font-semibold">On this page</p>
      <ScrollArea class="max-h-[calc(100svh-10rem)]">
        <ul class="space-y-1 pr-3">
          <For each={props.items}>
            {(item) => (
              <li>
                <a
                  href={`#${item.id}`}
                  data-active={active() === item.id ? "true" : undefined}
                  aria-current={active() === item.id ? "location" : undefined}
                  onClick={(e) => go(e, item.id)}
                  class={cn(
                    "text-muted-foreground hover:text-foreground data-[active=true]:text-foreground block py-0.5 leading-6 transition-colors data-[active=true]:font-medium",
                    item.depth === 1 && "pl-3"
                  )}
                >
                  {item.title}
                </a>
              </li>
            )}
          </For>
        </ul>
      </ScrollArea>
    </nav>
  )
}
