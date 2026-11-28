import { CheckIcon, CopyIcon } from "@lucide/solid"
import { createMemo, createSignal, For, Show } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { highlight, type TokenKind } from "../lib/highlight"

const COLORS: Record<TokenKind, string> = {
  plain: "",
  keyword: "text-[#cf222e] dark:text-[#ff7b72]",
  string: "text-[#0a3069] dark:text-[#a5d6ff]",
  comment: "text-muted-foreground italic",
  tag: "text-[#116329] dark:text-[#7ee787]",
  number: "text-[#0550ae] dark:text-[#79c0ff]",
  attr: "text-[#8250df] dark:text-[#d2a8ff]",
}

export function CopyButton(props: { value: string; class?: string }) {
  const [copied, setCopied] = createSignal(false)
  return (
    <button
      type="button"
      aria-label="Copy to clipboard"
      class={cn(
        "text-muted-foreground hover:bg-accent hover:text-foreground inline-flex size-7 items-center justify-center rounded-md transition-colors [&_svg]:size-3.5",
        props.class
      )}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(props.value)
        } catch {}
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      <Show when={copied()} fallback={<CopyIcon />}>
        <CheckIcon />
      </Show>
    </button>
  )
}

export function CodeBlock(props: {
  code: string
  title?: string
  class?: string
  maxHeight?: string
}) {
  const tokens = createMemo(() => highlight(props.code.trimEnd()))
  return (
    <div class={cn("bg-muted/40 relative overflow-hidden rounded-lg border", props.class)}>
      <Show when={props.title}>
        <div class="text-muted-foreground border-b px-4 py-2 font-mono text-xs">{props.title}</div>
      </Show>
      <CopyButton value={props.code} class="bg-background/90 absolute top-2 right-2 z-10 border" />
      <pre
        class="overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed"
        style={{ "max-height": props.maxHeight ?? "28rem" }}
      >
        <code>
          <For each={tokens()}>{(t) => <span class={COLORS[t.kind]}>{t.text}</span>}</For>
        </code>
      </pre>
    </div>
  )
}
