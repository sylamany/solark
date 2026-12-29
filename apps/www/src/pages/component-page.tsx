import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from "lucide-solid"
import { For, Show } from "solid-js"

import { Badge } from "@/registry/default/ui/badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/default/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"
import { ApiReference } from "../components/api-reference"
import { CodeBlock } from "../components/code-block"
import { ComponentPreview } from "../components/component-preview"
import { InstallTabs } from "../components/install-tabs"
import { TableOfContents, type TocItem } from "../components/table-of-contents"
import { groupOf, orderedDocs, type DocItem } from "../lib/docs"
import { href } from "../lib/router"
import { Code, H2, H3, P, PageHeader, Step, Steps } from "./prose"

function PagerCard(props: { doc: DocItem; dir: "prev" | "next" }) {
  return (
    <a href={href(`/docs/components/${props.doc.name}`)} class="group block flex-1 rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
      <Card class="group-hover:bg-accent/50 h-full gap-0 py-4 transition-colors">
        <CardHeader class={props.dir === "next" ? "px-4 text-right" : "px-4"}>
          <CardDescription class={`flex items-center gap-1 text-xs ${props.dir === "next" ? "justify-end" : ""}`}>
            <Show when={props.dir === "prev"}>
              <ArrowLeftIcon class="size-3.5" />
            </Show>
            {props.dir === "prev" ? "Previous" : "Next"}
            <Show when={props.dir === "next"}>
              <ArrowRightIcon class="size-3.5" />
            </Show>
          </CardDescription>
          <CardTitle class="text-base">{props.doc.title}</CardTitle>
        </CardHeader>
      </Card>
    </a>
  )
}

export function ComponentPage(props: { doc: DocItem }) {
  const index = () => orderedDocs.findIndex((d) => d.name === props.doc.name)
  const prev = () => orderedDocs[index() - 1]
  const next = () => orderedDocs[index() + 1]
  const usage = () => {
    const names = props.doc.exports
    const list = names.length > 2 ? `{\n  ${names.join(",\n  ")},\n}` : `{ ${names.join(", ")} }`
    return `import ${list} from "~/components/ui/${props.doc.name}"`
  }
  const toc = (): TocItem[] => [
    { id: "installation", title: "Installation", depth: 0 },
    { id: "usage", title: "Usage", depth: 0 },
    ...(props.doc.examples.length
      ? [
          { id: "examples", title: "Examples", depth: 0 as const },
          ...props.doc.examples.map((ex) => ({ id: `example-${ex.slug}`, title: ex.title, depth: 1 as const })),
        ]
      : []),
    ...(props.doc.api.length
      ? [
          { id: "api-reference", title: "API Reference", depth: 0 as const },
          ...props.doc.api.map((part) => ({ id: `api-${part.name}`, title: part.name, depth: 1 as const })),
        ]
      : []),
  ]

  return (
    <div class="xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-12">
      <div class="min-w-0 space-y-8">
        <nav aria-label="Breadcrumb" class="text-muted-foreground text-sm">
          <ol class="flex flex-wrap items-center gap-1.5">
            <li>
              <a href={href("/docs")} class="hover:text-foreground transition-colors">Docs</a>
            </li>
            <li aria-hidden="true">›</li>
            <li>Components</li>
            <Show when={groupOf(props.doc.name)}>
              {(g) => (
                <>
                  <li aria-hidden="true">›</li>
                  <li>{g()}</li>
                </>
              )}
            </Show>
            <li aria-hidden="true">›</li>
            <li aria-current="page" class="text-foreground">{props.doc.title}</li>
          </ol>
        </nav>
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
                  <H3 id={`example-${ex.slug}`}>{ex.title}</H3>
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

        <nav aria-label="Pagination" class="flex flex-col gap-3 border-t pt-6 sm:flex-row">
          <Show when={prev()} fallback={<span class="hidden flex-1 sm:block" />}>
            {(p) => <PagerCard doc={p()} dir="prev" />}
          </Show>
          <Show when={next()} fallback={<span class="hidden flex-1 sm:block" />}>
            {(n) => <PagerCard doc={n()} dir="next" />}
          </Show>
        </nav>
      </div>

      <aside class="hidden xl:block">
        <div class="sticky top-24">
          <TableOfContents items={toc()} />
        </div>
      </aside>
    </div>
  )
}
