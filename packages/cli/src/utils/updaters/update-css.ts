import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

import type { RegistryItem } from "../../registry/schema"

const BLOCKS = {
  light: { selector: ":root", pattern: /(^|\n)\s*:root\s*\{/ },
  dark: { selector: ".dark", pattern: /(^|\n)\s*\.dark\s*\{/ },
  theme: { selector: "@theme inline", pattern: /(^|\n)\s*@theme\s+inline\s*\{/ },
} as const

/** Index of the "}" that closes the block whose "{" is at `open`. */
function findClose(css: string, open: number): number {
  let depth = 0
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++
    else if (css[i] === "}") {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function varName(key: string) {
  return key.startsWith("--") ? key : `--${key}`
}

export function upsertVars(
  css: string,
  kind: keyof typeof BLOCKS,
  vars: Record<string, string>
): string {
  const entries = Object.entries(vars)
  if (entries.length === 0) return css
  const { selector, pattern } = BLOCKS[kind]
  const m = pattern.exec(css)
  if (!m) {
    const body = entries.map(([k, v]) => `  ${varName(k)}: ${v};`).join("\n")
    return `${css.replace(/\s*$/, "")}\n\n${selector} {\n${body}\n}\n`
  }
  const open = css.indexOf("{", m.index)
  const close = findClose(css, open)
  if (close < 0) return css
  let body = css.slice(open + 1, close)
  for (const [k, v] of entries) {
    const name = varName(k)
    const escaped = name.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")
    const line = new RegExp(`(^|\\n)([ \\t]*)${escaped}\\s*:[^;]*;`)
    if (line.test(body)) {
      body = body.replace(line, `$1$2${name}: ${v};`)
    } else {
      body = `${body.replace(/\s*$/, "")}\n  ${name}: ${v};\n`
    }
  }
  return css.slice(0, open + 1) + body + css.slice(close)
}

/** Make sure the stylesheet starts with the imports the components need. */
export function ensureHeader(css: string, imports: string[]): string {
  let out = css
  const lines: string[] = []
  for (const imp of imports) {
    const re = new RegExp(`@import\\s+["']${imp.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`)
    if (!re.test(out)) lines.push(`@import "${imp}";`)
  }
  if (!/@custom-variant\s+dark/.test(out)) {
    lines.push("", "@custom-variant dark (&:is(.dark *));")
  }
  if (lines.length === 0) return out
  // Insert after the last top-level @import (CSS requires @import before other rules),
  // even when comments come first.
  let end = -1
  const re = /^[ \t]*@import[^;]*;[ \t]*$/gm
  for (let m = re.exec(out); m; m = re.exec(out)) end = m.index + m[0].length
  if (end >= 0) {
    return `${out.slice(0, end)}\n${lines.join("\n")}\n${out.slice(end).replace(/^\n+/, "\n")}`
  }
  return `${lines.join("\n")}\n\n${out}`.replace(/\n{3,}/g, "\n\n")
}

export function appendCss(css: string, name: string, extra: string): string {
  const marker = `/* solark: ${name} */`
  if (css.includes(marker)) return css
  return `${css.replace(/\s*$/, "")}\n\n${marker}\n${extra.trim()}\n`
}

export interface CssUpdateResult {
  file: string
  changed: boolean
}

export function updateCss(
  file: string,
  items: RegistryItem[],
  opts: { imports?: string[]; dryRun?: boolean } = {}
): CssUpdateResult {
  const before = existsSync(file) ? readFileSync(file, "utf8") : ""
  let css = before
  if (opts.imports) css = ensureHeader(css, opts.imports)
  for (const item of items) {
    if (item.cssVars?.theme) css = upsertVars(css, "theme", item.cssVars.theme)
    if (item.cssVars?.light) css = upsertVars(css, "light", item.cssVars.light)
    if (item.cssVars?.dark) css = upsertVars(css, "dark", item.cssVars.dark)
    if (item.css) css = appendCss(css, item.name, item.css)
  }
  const changed = css !== before
  if (changed && !opts.dryRun) {
    mkdirSync(path.dirname(file), { recursive: true })
    writeFileSync(file, css)
  }
  return { file, changed }
}
