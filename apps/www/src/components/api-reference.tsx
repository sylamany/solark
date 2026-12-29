import { For, Show } from "solid-js"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"
import type { PartDoc } from "../content/types"

function Mono(props: { children: string; class?: string }) {
  return (
    <code
      class={`bg-muted rounded px-[0.3rem] py-[0.15rem] font-mono text-[0.8rem] break-words ${props.class ?? ""}`}
    >
      {props.children}
    </code>
  )
}

/** Props and data-attribute tables for each exported part of a component. */
export function ApiReference(props: { parts: PartDoc[] }) {
  return (
    <div class="space-y-10">
      <For each={props.parts}>
        {(part) => (
          <div class="space-y-3">
            <h3 id={`api-${part.name}`} class="scroll-m-20 font-mono text-lg font-semibold tracking-tight">
              {part.name}
            </h3>
            <p class="text-muted-foreground leading-7">{part.description}</p>

            <Show when={(part.props ?? []).length > 0}>
              <div class="rounded-lg border">
                <Table>
                  <TableHeader class="bg-muted/50">
                    <TableRow class="hover:bg-transparent">
                      <TableHead class="text-muted-foreground px-4">Prop</TableHead>
                      <TableHead class="text-muted-foreground px-4">Type</TableHead>
                      <TableHead class="text-muted-foreground px-4">Default</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <For each={part.props}>
                      {(p) => (
                        <TableRow class="align-top hover:bg-transparent">
                          <TableCell class="px-4 py-3 whitespace-normal">
                            <Mono class="text-foreground">{p.name}</Mono>
                            <Show when={p.required}>
                              <span class="text-destructive ml-1" title="Required">*</span>
                            </Show>
                            <p class="text-muted-foreground mt-1.5 min-w-[12rem] leading-6">{p.description}</p>
                          </TableCell>
                          <TableCell class="px-4 py-3 whitespace-normal">
                            <Mono>{p.type}</Mono>
                          </TableCell>
                          <TableCell class="text-muted-foreground px-4 py-3 whitespace-normal">
                            {p.default ? <Mono>{p.default}</Mono> : "—"}
                          </TableCell>
                        </TableRow>
                      )}
                    </For>
                  </TableBody>
                </Table>
              </div>
            </Show>

            <Show when={(part.dataAttributes ?? []).length > 0}>
              <div class="rounded-lg border">
                <Table>
                  <TableHeader class="bg-muted/50">
                    <TableRow class="hover:bg-transparent">
                      <TableHead class="text-muted-foreground px-4">Data attribute</TableHead>
                      <TableHead class="text-muted-foreground px-4">Values</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <For each={part.dataAttributes}>
                      {(a) => (
                        <TableRow class="align-top hover:bg-transparent">
                          <TableCell class="px-4 py-3 whitespace-normal">
                            <Mono class="text-foreground">{a.name}</Mono>
                          </TableCell>
                          <TableCell class="text-muted-foreground px-4 py-3 whitespace-normal">{a.value}</TableCell>
                        </TableRow>
                      )}
                    </For>
                  </TableBody>
                </Table>
              </div>
            </Show>
          </div>
        )}
      </For>
    </div>
  )
}
