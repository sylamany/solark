/**
 * Extra documentation for a component page, beyond the main demo:
 * more examples and an API reference. One file per component lives in
 * src/content/components/<name>.ts and default-exports a `ComponentContent`.
 */

/** An extra live example. Its source is registry/default/examples/<component>-<slug>.tsx. */
export interface ExampleDoc {
  /** File suffix: `button-sizes.tsx` has the slug `sizes`. */
  slug: string
  title: string
  description?: string
}

/** One prop (or data attribute / CSS variable) of a component part. */
export interface PropDoc {
  name: string
  /** TypeScript-ish type, shown in monospace, e.g. `"sm" | "default"` or `(details) => void`. */
  type: string
  /** Default value, if any, e.g. `"default"` or `false`. */
  default?: string
  description: string
  required?: boolean
}

/** A data attribute the part sets, useful for styling (e.g. `data-state`). */
export interface DataAttrDoc {
  name: string
  value: string
}

/** One exported part, e.g. `Select`, `SelectTrigger`. */
export interface PartDoc {
  name: string
  description: string
  props?: PropDoc[]
  dataAttributes?: DataAttrDoc[]
}

export interface ComponentContent {
  examples?: ExampleDoc[]
  /** Short notes shown above the API tables (e.g. "Accepts every Ark UI Root prop"). */
  apiNotes?: string[]
  api?: PartDoc[]
}
