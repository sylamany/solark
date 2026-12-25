import { For } from "solid-js"

import { ScrollArea, ScrollBar } from "@/registry/default/ui/scroll-area"

const artworks = [
  { artist: "Ornella Binni", hue: "from-rose-400 to-orange-300" },
  { artist: "Tom Byrom", hue: "from-sky-400 to-indigo-400" },
  { artist: "Vladimir Malyavko", hue: "from-emerald-400 to-teal-300" },
  { artist: "Mia Chen", hue: "from-amber-300 to-yellow-200" },
  { artist: "Jonas Weber", hue: "from-fuchsia-400 to-purple-400" },
]

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea class="w-80 rounded-md border whitespace-nowrap sm:w-96">
      <div class="flex w-max gap-4 p-4">
        <For each={artworks}>
          {(artwork) => (
            <figure class="shrink-0">
              <div class={`h-36 w-28 rounded-md bg-gradient-to-br ${artwork.hue}`} />
              <figcaption class="text-muted-foreground pt-2 text-xs">
                Photo by <span class="text-foreground font-semibold">{artwork.artist}</span>
              </figcaption>
            </figure>
          )}
        </For>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
