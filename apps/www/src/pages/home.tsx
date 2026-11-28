import { ArrowRightIcon } from "@lucide/solid"
import { For } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import { CopyButton } from "../components/code-block"
import { findDoc } from "../lib/docs"
import { href, navigate } from "../lib/router"

const SHOWCASE = ["card", "tabs", "accordion", "checkbox", "select", "button", "progress", "dialog", "switch"]

export function HomePage() {
  return (
    <div class="mx-auto max-w-screen-2xl px-4 md:px-8">
      <section class="flex flex-col items-center gap-4 py-16 text-center md:py-24">
        <a href={href("/docs/porting")}>
          <Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1">
            SolidJS + Ark UI <ArrowRightIcon />
          </Badge>
        </a>
        <h1 class="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          Build your component library for SolidJS
        </h1>
        <p class="text-muted-foreground max-w-2xl text-lg text-balance">
          Accessible components built on Ark UI and styled with Tailwind CSS. Add them to your
          project with one command and make them yours. Open code, no package to fight.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Button size="lg" onClick={() => navigate("/docs/installation")}>
            Get Started
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate("/docs/components/button")}>
            Browse Components
          </Button>
        </div>
        <div class="bg-muted/40 mt-4 flex items-center gap-3 rounded-lg border py-1.5 pr-1.5 pl-4 font-mono text-sm">
          <span class="text-muted-foreground">$</span>
          bunx solark init
          <CopyButton value="bunx solark init" />
        </div>
      </section>

      <section class="columns-1 gap-4 pb-24 md:columns-2 xl:columns-3">
        <For each={SHOWCASE}>
          {(name) => {
            const doc = findDoc(name)
            return (
              <div class="bg-card mb-4 break-inside-avoid overflow-hidden rounded-xl border shadow-sm">
                <div class="bg-muted/40 flex items-center justify-between border-b px-4 py-2.5">
                  <span class="text-sm font-medium">{doc?.title}</span>
                  <a
                    href={href(`/docs/components/${name}`)}
                    class="text-muted-foreground hover:text-foreground text-xs"
                  >
                    View docs →
                  </a>
                </div>
                <div class="flex min-h-40 items-center justify-center p-8">
                  {doc?.demo ? <Dynamic component={doc.demo} /> : null}
                </div>
              </div>
            )
          }}
        </For>
      </section>
    </div>
  )
}
