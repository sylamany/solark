import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from "@lucide/solid"
import { For, Show } from "solid-js"

import { Badge } from "@/registry/default/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"
import { ApiReference } from "../components/api-reference"
import { CodeBlock } from "../components/code-block"
import { ComponentPreview } from "../components/component-preview"
import { InstallTabs } from "../components/install-tabs"
import { docs, type DocItem } from "../lib/docs"
import { href } from "../lib/router"
import { Code, H2, H3, P, PageHeader, Step, Steps } from "./prose"

export function ComponentPage(props: { doc: DocItem }) {
  const index = () => docs.findIndex((d) => d.name === props.doc.name)
  const prev = () => docs[index() - 1]
  const next = () => docs[index() + 1]
  const usage = () => {
    const names = props.doc.exports
    const list = names.length > 2 ? `{\n  ${names.join(",\n  ")},\n}` : `{ ${names.join(", ")} }`
    return `import ${list} from "~/components/ui/${props.doc.name}"`
  }

  return (
    <div class="space-y-8">
      <div class="text-muted-foreground text-sm">
        <a href={href("/docs")} class="hover:text-foreground">Docs</a> ›{" "}
        <span>Components</span> › <span class="text-foreground">{props.doc.title}</span>
      </div>
      <PageHeader title={props.doc.title} description={props.doc.description}>
        <div class="flex flex-wrap gap-2 pt-2">
          <Show when={props.doc.ark}>
            <a href={`https://ark-ui.com/docs/components/${props.doc.ark}`} target="_blank" rel="noreferrer">
              <Badge variant="secondary" class="gap-1">
                Ark UI <ExternalLinkIcon />
              </Badge>
            </a>
          </Show>
          <For each={props.doc.item.dependencies ?? []}>
            {(d) => <Badge variant="outline" class="font-mono">{d}</Badge>}
          </For>
        </div>
      </PageHeader>

      <ComponentPreview demo={props.doc.demo} source={props.doc.demoSource} />

      <section>
        <H2 id="installation">Installation</H2>
        <Tabs defaultValue="cli" class="mt-4">
          <TabsList>
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
          </TabsList>
          <TabsContent value="cli" class="pt-2">
            <InstallTabs command={`add ${props.doc.name}`} />
          </TabsContent>
          <TabsContent value="manual">
            <Steps>
              <Show when={(props.doc.item.dependencies ?? []).length > 0}>
                <Step title="Install the following dependencies:">
                  <InstallTabs packages={props.doc.item.dependencies} />
                </Step>
              </Show>
              <Step title="Copy and paste the following code into your project.">
                <CodeBlock code={props.doc.source} title={`components/ui/${props.doc.name}.tsx`} />
              </Step>
              <Step title="Update the import paths to match your project setup.">
                <P>
                  Imports of <Code>@/registry/default/lib/utils</Code> become your utils alias, for
                  example <Code>~/lib/utils</Code>. The CLI does this for you.
                </P>
              </Step>
            </Steps>
          </TabsContent>
        </Tabs>
      </section>

      <section>
        <H2 id="usage">Usage</H2>
        <CodeBlock code={usage()} class="mt-4" />
      </section>

      <Show when={props.doc.examples.length > 0}>
        <section>
          <H2 id="examples">Examples</H2>
          <For each={props.doc.examples}>
            {(ex) => (
              <div class="space-y-3">
                <H3>{ex.title}</H3>
                <Show when={ex.description}>
                  <P class="text-muted-foreground">{ex.description}</P>
                </Show>
                <ComponentPreview demo={ex.demo} source={ex.source} class="min-h-[240px]" />
              </div>
            )}
          </For>
        </section>
      </Show>

      <Show when={props.doc.api.length > 0}>
        <section>
          <H2 id="api-reference">API Reference</H2>
          <For each={props.doc.apiNotes}>{(note) => <P class="text-muted-foreground">{note}</P>}</For>
          <div class="mt-6">
            <ApiReference parts={props.doc.api} />
          </div>
        </section>
      </Show>

      <div class="flex items-center justify-between border-t pt-6 text-sm">
        <Show when={prev()} fallback={<span />}>
          {(p) => (
            <a href={href(`/docs/components/${p().name}`)} class="hover:bg-accent flex items-center gap-2 rounded-md border px-3 py-2">
              <ArrowLeftIcon class="size-4" /> {p().title}
            </a>
          )}
        </Show>
        <Show when={next()}>
          {(n) => (
            <a href={href(`/docs/components/${n().name}`)} class="hover:bg-accent flex items-center gap-2 rounded-md border px-3 py-2">
              {n().title} <ArrowRightIcon class="size-4" />
            </a>
          )}
        </Show>
      </div>
    </div>
  )
}
