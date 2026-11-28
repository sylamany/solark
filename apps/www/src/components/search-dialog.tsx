import { FileTextIcon, SearchIcon, SquareIcon } from "@lucide/solid"
import { createMemo, createSignal, For, onCleanup, onSettled, Show } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { Dialog, DialogContent, DialogTitle } from "@/registry/default/ui/dialog"
import { docs } from "../lib/docs"
import { navigate } from "../lib/router"
import { GETTING_STARTED } from "./sidebar"

interface Entry {
  group: "Getting Started" | "Components"
  title: string
  description: string
  to: string
}

const ENTRIES: Entry[] = [
  ...GETTING_STARTED.map((p) => ({ group: "Getting Started" as const, title: p.title, description: "", to: p.to })),
  ...docs.map((d) => ({
    group: "Components" as const,
    title: d.title,
    description: d.description,
    to: `/docs/components/${d.name}`,
  })),
]

/** Title matches rank above description-only matches; prefix matches rank first. */
function search(query: string): Entry[] {
  const q = query.trim().toLowerCase()
  if (!q) return ENTRIES
  const scored: [number, Entry][] = []
  for (const e of ENTRIES) {
    const t = e.title.toLowerCase()
    const score = t.startsWith(q) ? 0 : t.includes(q) ? 1 : e.description.toLowerCase().includes(q) ? 2 : -1
    if (score >= 0) scored.push([score, e])
  }
  return scored.sort((a, b) => a[0] - b[0]).map(([, e]) => e)
}

/** The header's "Browse components…" button plus a Ctrl/⌘+K search dialog over docs and components. */
export function SearchDialog() {
  const [open, setOpen] = createSignal(false)
  const [query, setQuery] = createSignal("")
  const [active, setActive] = createSignal(0)
  const results = createMemo(() => search(query()))
  let input: HTMLInputElement | undefined
  let list: HTMLDivElement | undefined

  const show = () => {
    setQuery("")
    setActive(0)
    setOpen(true)
  }
  const go = (e: Entry | undefined) => {
    if (!e) return
    setOpen(false)
    navigate(e.to)
  }
  const move = (delta: number) => {
    const n = results().length
    if (!n) return
    setActive((i) => (i + delta + n) % n)
    list?.querySelector(`[data-index="${active()}"]`)?.scrollIntoView({ block: "nearest" })
  }

  onSettled(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (open()) setOpen(false)
        else show()
      }
    }
    window.addEventListener("keydown", onKey)
    onCleanup(() => window.removeEventListener("keydown", onKey))
  })

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <>
      <button
        type="button"
        onClick={show}
        class="text-muted-foreground bg-muted/50 hover:bg-muted mr-2 hidden h-8 w-64 items-center gap-2 rounded-md border pr-1.5 pl-3 text-sm whitespace-nowrap transition-colors lg:flex"
      >
        <SearchIcon class="size-4" />
        <span class="flex-1 truncate text-left">Browse components…</span>
        <kbd class="bg-background pointer-events-none rounded border px-1.5 font-mono text-[10px] font-medium">
          {isMac ? "⌘" : "Ctrl"} K
        </kbd>
      </button>
      <button
        type="button"
        onClick={show}
        aria-label="Search components and docs"
        class="hover:bg-accent inline-flex size-9 items-center justify-center rounded-md transition-colors lg:hidden [&_svg]:size-4"
      >
        <SearchIcon />
      </button>

      <Dialog open={open()} onOpenChange={(d) => setOpen(d.open)} initialFocusEl={() => input ?? null}>
        <DialogContent showCloseButton={false} class="top-[15vh] gap-0 self-start overflow-hidden p-0 sm:max-w-xl">
          <DialogTitle class="sr-only">Search documentation</DialogTitle>
          <div class="flex items-center gap-2 border-b px-3">
            <SearchIcon class="text-muted-foreground size-4 shrink-0" />
            <input
              ref={input}
              value={query()}
              onInput={(e) => {
                setQuery(e.currentTarget.value)
                setActive(0)
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") (e.preventDefault(), move(1))
                else if (e.key === "ArrowUp") (e.preventDefault(), move(-1))
                else if (e.key === "Enter") (e.preventDefault(), go(results()[active()]))
              }}
              placeholder="Search components and docs…"
              aria-label="Search components and docs"
              aria-controls="search-results"
              aria-activedescendant={results().length ? `search-item-${active()}` : undefined}
              class="placeholder:text-muted-foreground h-12 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <div ref={list} id="search-results" role="listbox" class="max-h-80 overflow-y-auto p-2">
            <Show
              when={results().length}
              fallback={<p class="text-muted-foreground py-6 text-center text-sm">No results for “{query()}”.</p>}
            >
              <For each={results()}>
                {(e, i) => (
                  <>
                    <Show when={i() === 0 || results()[i() - 1]!.group !== e.group}>
                      <div class="text-muted-foreground px-2 pt-2 pb-1 text-xs font-medium">{e.group}</div>
                    </Show>
                    <div
                      id={`search-item-${i()}`}
                      data-index={i()}
                      role="option"
                      aria-selected={active() === i() ? "true" : "false"}
                      onPointerMove={() => void setActive(i())}
                      onClick={() => go(e)}
                      class={cn(
                        "flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm",
                        active() === i() && "bg-accent text-accent-foreground"
                      )}
                    >
                      {e.group === "Components" ? (
                        <SquareIcon class="text-muted-foreground size-4 shrink-0" />
                      ) : (
                        <FileTextIcon class="text-muted-foreground size-4 shrink-0" />
                      )}
                      <span class="font-medium">{e.title}</span>
                      <span class="text-muted-foreground truncate">{e.description}</span>
                    </div>
                  </>
                )}
              </For>
            </Show>
          </div>
          <div class="text-muted-foreground flex gap-4 border-t px-3 py-2 text-xs">
            <span>↑↓ to move</span>
            <span>↵ to open</span>
            <span>Esc to close</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
