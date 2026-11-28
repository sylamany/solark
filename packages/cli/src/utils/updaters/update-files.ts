import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

import { confirm, isCancel } from "@clack/prompts"

import type { Config, RegistryItem, RegistryItemFile } from "../../registry/schema"
import { transform } from "../../transformers"

/** Where a registry file goes in the user's project. */
export function resolveFileTarget(file: RegistryItemFile, config: Config): string {
  const p = config.resolvedPaths
  if (file.target) {
    const t = file.target.replace(/^~\//, "")
    return path.resolve(p.cwd, t)
  }
  const normalized = file.path.replace(/\\/g, "/")
  const after = (segment: string) => {
    const i = normalized.lastIndexOf(`/${segment}/`)
    if (i >= 0) return normalized.slice(i + segment.length + 2)
    if (normalized.startsWith(`${segment}/`)) return normalized.slice(segment.length + 1)
    return path.basename(normalized)
  }
  switch (file.type) {
    case "registry:ui":
      return path.join(p.ui, after("ui"))
    case "registry:lib": {
      const rel = after("lib")
      if (rel.replace(/\.(t|j)sx?$/, "") === "utils") {
        return `${p.utils}${path.extname(rel) || ".ts"}`
      }
      return path.join(p.lib, rel)
    }
    case "registry:hook":
      return path.join(p.hooks, after("hooks"))
    case "registry:component":
    case "registry:block":
    case "registry:example":
      return path.join(p.components, path.basename(normalized))
    default:
      return path.resolve(p.cwd, normalized.replace(/^registry\/[^/]+\//, ""))
  }
}

export interface FileChange {
  path: string
  status: "created" | "updated" | "skipped" | "identical"
}

export async function updateFiles(
  items: RegistryItem[],
  config: Config,
  opts: { overwrite?: boolean; yes?: boolean; dryRun?: boolean; silent?: boolean }
): Promise<FileChange[]> {
  const changes: FileChange[] = []
  for (const item of items) {
    for (const file of item.files ?? []) {
      if (file.content === undefined) continue
      const target = resolveFileTarget(file, config)
      const content = transform(file.content, config)
      const rel = path.relative(config.resolvedPaths.cwd, target)
      if (existsSync(target)) {
        const current = readFileSync(target, "utf8")
        if (current === content) {
          changes.push({ path: rel, status: "identical" })
          continue
        }
        let overwrite = !!opts.overwrite
        if (!overwrite && !opts.yes && process.stdin.isTTY && !opts.dryRun) {
          const answer = await confirm({
            message: `${rel} already exists and differs. Overwrite it?`,
            initialValue: false,
          })
          overwrite = !isCancel(answer) && answer === true
        }
        if (!overwrite) {
          changes.push({ path: rel, status: "skipped" })
          continue
        }
        if (!opts.dryRun) writeFileSync(target, content)
        changes.push({ path: rel, status: "updated" })
        continue
      }
      if (!opts.dryRun) {
        mkdirSync(path.dirname(target), { recursive: true })
        writeFileSync(target, content)
      }
      changes.push({ path: rel, status: "created" })
    }
  }
  return changes
}
