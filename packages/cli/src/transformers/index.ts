import type { RawConfig } from "../registry/schema"
import { uiAlias } from "../utils/get-config"

/**
 * Registry files import each other through "@/registry/<style>/..." (the same convention as
 * shadcn). Rewrite those imports to the aliases in the user's components.json.
 */
export function transformImports(content: string, config: RawConfig): string {
  const ui = uiAlias(config)
  const lib = config.aliases.lib ?? config.aliases.utils.replace(/\/utils$/, "")
  const hooks = config.aliases.hooks ?? config.aliases.components.replace(/\/components$/, "/hooks")

  const rewrite = (spec: string): string => {
    let m: RegExpMatchArray | null
    if ((m = spec.match(/^@\/registry\/[^/]+\/lib\/utils$/)) || spec === "@/lib/utils") {
      return config.aliases.utils
    }
    if ((m = spec.match(/^@\/registry\/[^/]+\/ui\/(.+)$/))) return `${ui}/${m[1]}`
    if ((m = spec.match(/^@\/registry\/[^/]+\/lib\/(.+)$/))) return `${lib}/${m[1]}`
    if ((m = spec.match(/^@\/registry\/[^/]+\/hooks\/(.+)$/))) return `${hooks}/${m[1]}`
    if ((m = spec.match(/^@\/registry\/[^/]+\/(?:components|blocks)\/(.+)$/))) {
      return `${config.aliases.components}/${m[1]}`
    }
    if ((m = spec.match(/^@\/components\/ui\/(.+)$/))) return `${ui}/${m[1]}`
    if ((m = spec.match(/^@\/components\/(.+)$/))) return `${config.aliases.components}/${m[1]}`
    if ((m = spec.match(/^@\/hooks\/(.+)$/))) return `${hooks}/${m[1]}`
    if ((m = spec.match(/^@\/lib\/(.+)$/))) return `${lib}/${m[1]}`
    return spec
  }

  // import ... from "x" | export ... from "x" | import "x" | import("x")
  return content.replace(
    /(\bfrom\s+|\bimport\s+|\bimport\(\s*)(["'])(@\/[^"']+)\2/g,
    (_all, lead: string, q: string, spec: string) => `${lead}${q}${rewrite(spec)}${q}`
  )
}

/** Apply the Tailwind prefix from components.json to class strings (best effort, off by default). */
export function transformTwPrefix(content: string, config: RawConfig): string {
  const prefix = config.tailwind.prefix
  if (!prefix) return content
  return content.replace(/class="([^"]*)"/g, (_m, classes: string) => {
    const out = classes
      .split(/\s+/)
      .filter(Boolean)
      .map((c) => `${prefix}:${c}`)
      .join(" ")
    return `class="${out}"`
  })
}

export function transform(content: string, config: RawConfig): string {
  return transformTwPrefix(transformImports(content, config), config)
}
