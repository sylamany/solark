import { For, Show } from "solid-js"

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
              <div class="overflow-x-auto rounded-lg border">
                <table class="w-full text-left text-sm">
                  <thead class="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th class="px-4 py-2 font-medium">Prop</th>
                      <th class="px-4 py-2 font-medium">Type</th>
                      <th class="px-4 py-2 font-medium">Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    <For each={part.props}>
                      {(p) => (
                        <tr class="border-t align-top">
                          <td class="px-4 py-3">
                            <Mono class="text-foreground">{p.name}</Mono>
                            <Show when={p.required}>
                              <span class="text-destructive ml-1" title="Required">*</span>
                            </Show>
                            <p class="text-muted-foreground mt-1.5 min-w-[12rem] leading-6">{p.description}</p>
                          </td>
                          <td class="px-4 py-3">
                            <Mono>{p.type}</Mono>
                          </td>
                          <td class="text-muted-foreground px-4 py-3">
                            {p.default ? <Mono>{p.default}</Mono> : "—"}
                          </td>
                        </tr>
                      )}
                    </For>
                  </tbody>
                </table>
              </div>
            </Show>

            <Show when={(part.dataAttributes ?? []).length > 0}>
              <div class="overflow-x-auto rounded-lg border">
                <table class="w-full text-left text-sm">
                  <thead class="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th class="px-4 py-2 font-medium">Data attribute</th>
                      <th class="px-4 py-2 font-medium">Values</th>
                    </tr>
                  </thead>
                  <tbody>
                    <For each={part.dataAttributes}>
                      {(a) => (
                        <tr class="border-t align-top">
                          <td class="px-4 py-3">
                            <Mono class="text-foreground">{a.name}</Mono>
                          </td>
                          <td class="text-muted-foreground px-4 py-3">{a.value}</td>
                        </tr>
                      )}
                    </For>
                  </tbody>
                </table>
              </div>
            </Show>
          </div>
        )}
      </For>
    </div>
  )
}
