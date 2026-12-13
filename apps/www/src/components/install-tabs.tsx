import { createSignal, For } from "solid-js"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"
import { CopyButton } from "./code-block"

const RUNNERS = [
  { id: "bun", run: "bunx", add: "bun add" },
  { id: "npm", run: "npx", add: "npm install" },
  { id: "pnpm", run: "pnpm dlx", add: "pnpm add" },
  { id: "yarn", run: "yarn dlx", add: "yarn add" },
] as const

type Runner = (typeof RUNNERS)[number]["id"]
const STORAGE_KEY = "solark-package-manager"

function storedRunner(): Runner {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (RUNNERS.some((r) => r.id === saved)) return saved as Runner
  } catch {}
  return "bun"
}

/** One choice for every InstallTabs on the site, remembered between visits. */
const [runner, setRunner] = createSignal<Runner>(storedRunner())

function chooseRunner(id: string) {
  if (!RUNNERS.some((r) => r.id === id)) return
  setRunner(id as Runner)
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {}
}

/** A command shown for each package manager; picking one switches every block on the site. */
export function InstallTabs(props: { command?: string; packages?: string[]; run?: string }) {
  const line = (r: (typeof RUNNERS)[number]) =>
    props.packages
      ? `${r.add} ${props.packages.join(" ")}`
      : props.run
        ? `${r.run} ${props.run}`
        : `${r.run} solark ${props.command}`
  return (
    <Tabs
      value={runner()}
      onValueChange={(d) => d.value && chooseRunner(d.value)}
      class="gap-0 overflow-hidden rounded-lg border"
    >
      <TabsList class="bg-muted/40 h-10 w-full justify-start rounded-none border-b px-2">
        <For each={RUNNERS}>
          {(r) => (
            <TabsTrigger value={r.id} class="h-7 flex-none px-3 font-mono text-xs">
              {r.id}
            </TabsTrigger>
          )}
        </For>
      </TabsList>
      <For each={RUNNERS}>
        {(r) => (
          <TabsContent value={r.id} class="bg-muted/20 relative">
            <pre class="overflow-x-auto p-4 pr-12 font-mono text-[13px]">{line(r)}</pre>
            <CopyButton value={line(r)} class="absolute top-2.5 right-2" />
          </TabsContent>
        )}
      </For>
    </Tabs>
  )
}
