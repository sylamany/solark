import type { Component } from "solid-js"

import type { RegistryItem } from "../../../../packages/cli/src/registry/schema"
import { ui_items } from "../../registry/registry-ui"
import type { ComponentContent, PartDoc } from "../content/types"

/** The demos, rendered live (registry/default/examples/<name>-demo.tsx). */
const demoModules = import.meta.glob<{ default: Component }>(
  "/registry/default/examples/*-demo.tsx",
  { eager: true }
)
/** Every example (main demos and the extra ones), rendered live. */
const exampleModules = import.meta.glob<{ default: Component }>(
  "/registry/default/examples/*.tsx",
  { eager: true }
)
/** Raw sources for the Code tabs. */
const demoSources = import.meta.glob<string>("/registry/default/examples/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})
/** Extra docs per component: more examples and the API reference (src/content/components/<name>.ts). */
const contentModules = import.meta.glob<{ default: ComponentContent }>("/src/content/components/*.ts", {
  eager: true,
})

const uiSources = import.meta.glob<string>("/registry/default/ui/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export interface ExampleItem {
  slug: string
  title: string
  description?: string
  demo?: Component
  source: string
}

export interface DocItem {
  item: RegistryItem
  name: string
  title: string
  description: string
  demo?: Component
  demoSource: string
  source: string
  exports: string[]
  /** Ark UI primitive this component wraps, for the docs link. */
  ark?: string
  /** Extra examples below the main demo. */
  examples: ExampleItem[]
  apiNotes: string[]
  api: PartDoc[]
}

const ARK_PARTS: Record<string, string> = {
  accordion: "accordion",
  avatar: "avatar",
  checkbox: "checkbox",
  "color-picker": "color-picker",
  combobox: "combobox",
  "date-picker": "date-picker",
  dialog: "dialog",
  "floating-panel": "floating-panel",
  menu: "menu",
  "navigation-menu": "navigation-menu",
  pagination: "pagination",
  popover: "popover",
  progress: "progress-linear",
  "qr-code": "qr-code",
  "radio-group": "radio-group",
  "scroll-area": "scroll-area",
  select: "select",
  sheet: "dialog",
  "signature-pad": "signature-pad",
  slider: "slider",
  switch: "switch",
  tabs: "tabs",
  toast: "toast",
  tooltip: "tooltip",
}

function exportsOf(source: string): string[] {
  const names: string[] = []
  for (const m of source.matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const n of (m[1] ?? "").split(",")) {
      const name = n.trim()
      if (name && !name.startsWith("type ")) names.push(name)
    }
  }
  return names
}

export const docs: DocItem[] = ui_items.map((item) => {
  const src = uiSources[`/registry/default/ui/${item.name}.tsx`] ?? ""
  const content = contentModules[`/src/content/components/${item.name}.ts`]?.default ?? {}
  const examples = (content.examples ?? []).map((ex) => {
    const file = `/registry/default/examples/${item.name}-${ex.slug}.tsx`
    return { ...ex, demo: exampleModules[file]?.default, source: demoSources[file] ?? "" }
  })
  return {
    item,
    name: item.name,
    title: item.title ?? item.name,
    description: item.description ?? "",
    demo: demoModules[`/registry/default/examples/${item.name}-demo.tsx`]?.default,
    demoSource: demoSources[`/registry/default/examples/${item.name}-demo.tsx`] ?? "",
    source: src,
    exports: exportsOf(src).filter((e) => !/Variants$/.test(e)),
    ark: ARK_PARTS[item.name],
    examples,
    apiNotes: content.apiNotes ?? [],
    api: content.api ?? [],
  }
})

/**
 * Sidebar groups, in display order. A component missing from every group lands in "Other", so a
 * new component never disappears from the navigation (add it to a group when you add it).
 */
const CATEGORIES: { title: string; names: string[] }[] = [
  {
    title: "Forms",
    names: [
      "button", "checkbox", "color-picker", "combobox", "date-picker", "input", "label",
      "radio-group", "select", "signature-pad", "slider", "switch", "textarea",
    ],
  },
  { title: "Overlays", names: ["dialog", "floating-panel", "menu", "popover", "sheet", "tooltip"] },
  { title: "Navigation", names: ["navigation-menu", "pagination", "sidebar", "tabs"] },
  { title: "Data display", names: ["avatar", "badge", "card", "qr-code", "table"] },
  { title: "Feedback", names: ["progress", "toast"] },
  { title: "Layout", names: ["accordion", "scroll-area", "separator"] },
]

export interface DocGroup {
  title: string
  items: DocItem[]
}

export const docGroups: DocGroup[] = (() => {
  const groups = CATEGORIES.map((c) => ({
    title: c.title,
    items: docs.filter((d) => c.names.includes(d.name)).sort((a, b) => a.title.localeCompare(b.title)),
  }))
  const grouped = new Set(CATEGORIES.flatMap((c) => c.names))
  const other = docs.filter((d) => !grouped.has(d.name))
  return [...groups, ...(other.length ? [{ title: "Other", items: other }] : [])].filter((g) => g.items.length)
})()

/** Components in sidebar order; previous/next links follow it. */
export const orderedDocs: DocItem[] = docGroups.flatMap((g) => g.items)

export function groupOf(name: string) {
  return docGroups.find((g) => g.items.some((d) => d.name === name))?.title
}

export function findDoc(name: string) {
  return docs.find((d) => d.name === name)
}

/** The demo source with registry imports written the way they look in a user's project. */
export function asProjectCode(code: string) {
  return code
    .replace(/@\/registry\/default\/ui\//g, "~/components/ui/")
    .replace(/@\/registry\/default\/lib\/utils/g, "~/lib/utils")
}
