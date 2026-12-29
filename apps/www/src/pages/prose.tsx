import type { JSX, ParentProps } from "solid-js"

import { cn } from "@/registry/default/lib/utils"

export function PageHeader(props: { title: string; description: string; children?: JSX.Element }) {
  return (
    <div class="space-y-2">
      <h1 class="scroll-m-20 text-3xl font-bold tracking-tight">{props.title}</h1>
      <p class="text-muted-foreground text-lg">{props.description}</p>
      {props.children}
    </div>
  )
}

export function H2(props: ParentProps<{ id?: string }>) {
  return (
    <h2 id={props.id} class="mt-12 scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">
      {props.children}
    </h2>
  )
}

export function H3(props: ParentProps<{ id?: string }>) {
  return (
    <h3 id={props.id} class="mt-8 scroll-m-20 text-lg font-semibold tracking-tight">
      {props.children}
    </h3>
  )
}

export function P(props: ParentProps<{ class?: string }>) {
  return <p class={cn("leading-7 [&:not(:first-child)]:mt-4", props.class)}>{props.children}</p>
}

export function Code(props: ParentProps) {
  return (
    <code class="bg-muted relative rounded px-[0.3rem] py-[0.15rem] font-mono text-[0.85em]">
      {props.children}
    </code>
  )
}

/** Numbered steps, like shadcn's installation guides. */
export function Steps(props: ParentProps) {
  return <ol class="mt-6 ml-4 space-y-8 border-l pl-8 [counter-reset:step]">{props.children}</ol>
}

export function Step(props: ParentProps<{ title: string }>) {
  return (
    <li class="relative [counter-increment:step] before:absolute before:-left-[3.05rem] before:flex before:size-9 before:items-center before:justify-center before:rounded-full before:border-4 before:border-background before:bg-muted before:text-sm before:font-medium before:content-[counter(step)]">
      <h3 class="mb-3 font-semibold tracking-tight">{props.title}</h3>
      <div class="space-y-3">{props.children}</div>
    </li>
  )
}
