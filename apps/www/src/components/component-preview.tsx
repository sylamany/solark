import type { Component } from "solid-js"
import { Dynamic } from "@solidjs/web"

import { cn } from "@/registry/default/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"
import { asProjectCode } from "../lib/docs"
import { CodeBlock } from "./code-block"

/** Preview | Code, like shadcn's docs. The preview is the real Solid + Ark UI component. */
export function ComponentPreview(props: {
  demo?: Component
  source: string
  class?: string
}) {
  return (
    <Tabs defaultValue="preview" class="gap-3">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div
          class={cn(
            "flex min-h-[340px] w-full items-center justify-center rounded-lg border p-10",
            props.class
          )}
        >
          {props.demo ? <Dynamic component={props.demo} /> : null}
        </div>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock code={asProjectCode(props.source)} />
      </TabsContent>
    </Tabs>
  )
}
