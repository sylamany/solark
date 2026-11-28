import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

export interface TsPaths {
  baseUrl: string
  paths: Record<string, string[]>
}

/** Strip // and /* *\/ comments and trailing commas so tsconfig files parse as JSON. */
export function parseJsonc<T = unknown>(text: string): T {
  let out = ""
  let inString = false
  let quote = ""
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const next = text[i + 1]
    if (inString) {
      out += ch
      if (ch === "\\") {
        out += next ?? ""
        i++
      } else if (ch === quote) {
        inString = false
      }
      continue
    }
    if (ch === '"' || ch === "'") {
      inString = true
      quote = ch
      out += ch
      continue
    }
    if (ch === "/" && next === "/") {
      while (i < text.length && text[i] !== "\n") i++
      out += "\n"
      continue
    }
    if (ch === "/" && next === "*") {
      i += 2
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i++
      i++
      continue
    }
    out += ch
  }
  out = out.replace(/,(\s*[}\]])/g, "$1")
  return JSON.parse(out) as T
}

interface TsConfigJson {
  extends?: string | string[]
  compilerOptions?: { baseUrl?: string; paths?: Record<string, string[]> }
  references?: { path: string }[]
}

function readTsConfig(file: string, seen = new Set<string>()): TsPaths | null {
  if (!existsSync(file) || seen.has(file)) return null
  seen.add(file)
  let json: TsConfigJson
  try {
    json = parseJsonc<TsConfigJson>(readFileSync(file, "utf8"))
  } catch {
    return null
  }
  const dir = path.dirname(file)
  const opts = json.compilerOptions ?? {}
  if (opts.paths) {
    return {
      baseUrl: path.resolve(dir, opts.baseUrl ?? "."),
      paths: opts.paths,
    }
  }
  // Follow "extends" (relative files only) and project references (Vite templates).
  const parents = Array.isArray(json.extends)
    ? json.extends
    : json.extends
      ? [json.extends]
      : []
  for (const parent of parents) {
    if (!parent.startsWith(".")) continue
    const p = path.resolve(dir, parent.endsWith(".json") ? parent : `${parent}.json`)
    const found = readTsConfig(p, seen)
    if (found) return found
  }
  for (const ref of json.references ?? []) {
    let p = path.resolve(dir, ref.path)
    if (!p.endsWith(".json")) p = path.join(p, "tsconfig.json")
    const found = readTsConfig(p, seen)
    if (found) return found
  }
  return null
}

export function getTsPaths(cwd: string): TsPaths | null {
  for (const name of ["tsconfig.json", "jsconfig.json", "tsconfig.app.json"]) {
    const found = readTsConfig(path.join(cwd, name))
    if (found) return found
  }
  return null
}

/** Find the import prefix the project uses for its source folder, e.g. "~" or "@". */
export function getAliasPrefix(cwd: string): string | null {
  const ts = getTsPaths(cwd)
  if (!ts) return null
  for (const key of Object.keys(ts.paths)) {
    const m = key.match(/^(.*)\/\*$/)
    if (m && m[1]) return m[1]
  }
  return null
}

/** Turn an import alias such as "~/components/ui" into a folder on disk. */
export function resolveAlias(alias: string, cwd: string): string {
  const ts = getTsPaths(cwd)
  if (ts) {
    for (const [key, targets] of Object.entries(ts.paths)) {
      const target = targets[0]
      if (!target) continue
      if (key.endsWith("/*")) {
        const prefix = key.slice(0, -1) // "~/"
        if (alias.startsWith(prefix)) {
          return path.resolve(ts.baseUrl, target.replace(/\*$/, ""), alias.slice(prefix.length))
        }
      } else if (alias === key) {
        return path.resolve(ts.baseUrl, target)
      }
    }
  }
  // No tsconfig paths: assume "<prefix>/x" maps to "src/x".
  const m = alias.match(/^[@~#][^/]*\/(.*)$/)
  if (m) return path.resolve(cwd, "src", m[1] ?? "")
  return path.resolve(cwd, alias)
}
