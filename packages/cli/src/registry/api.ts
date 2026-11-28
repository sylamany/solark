import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  registryIndexSchema,
  registryItemSchema,
  type RegistryIndex,
  type RegistryItem,
} from "./schema"

export const REGISTRY_ENV = "SOLARK_REGISTRY"

/**
 * The registry the CLI ships with: <package>/registry, copied from apps/www/public/r at build.
 * It lets the CLI work offline and without a hosted website.
 */
export function bundledRegistry(): string {
  const here = path.dirname(fileURLToPath(import.meta.url))
  for (const candidate of [
    path.resolve(here, "../registry"),
    path.resolve(here, "../../registry"),
    path.resolve(here, "../../../apps/www/public/r"),
  ]) {
    if (existsSync(path.join(candidate, "index.json"))) return candidate
  }
  return path.resolve(here, "../registry")
}

export function getRegistrySource(explicit?: string, fromConfig?: string): string {
  return explicit || process.env[REGISTRY_ENV] || fromConfig || bundledRegistry()
}

const isUrl = (s: string) => /^https?:\/\//.test(s)

/** A registry file that doesn't exist (missing file or HTTP 404). */
export class RegistryNotFoundError extends Error {}

async function readJson(source: string, rel: string): Promise<unknown> {
  if (isUrl(source)) {
    const url = new URL(rel, source.endsWith("/") ? source : `${source}/`)
    const res = await fetch(url)
    if (res.status === 404) throw new RegistryNotFoundError(`Not found in registry: ${url}`)
    if (!res.ok) {
      throw new Error(`Registry request failed: ${res.status} ${res.statusText} (${url})`)
    }
    return res.json()
  }
  const file = path.resolve(source, rel)
  if (!existsSync(file)) throw new RegistryNotFoundError(`Not found in registry: ${file}`)
  return JSON.parse(readFileSync(file, "utf8"))
}

export async function getRegistryIndex(source: string): Promise<RegistryIndex> {
  return registryIndexSchema.parse(await readJson(source, "index.json"))
}

/** An item name, a path or URL to an item .json file. */
export async function getRegistryItem(
  source: string,
  nameOrUrl: string,
  style: string
): Promise<RegistryItem> {
  let json: unknown
  if (isUrl(nameOrUrl)) {
    const res = await fetch(nameOrUrl)
    if (!res.ok) throw new Error(`Could not fetch ${nameOrUrl}: ${res.status}`)
    json = await res.json()
  } else if (nameOrUrl.endsWith(".json")) {
    json = JSON.parse(readFileSync(path.resolve(nameOrUrl), "utf8"))
  } else {
    try {
      json = await readJson(source, `styles/${style}/${nameOrUrl}.json`)
    } catch (e) {
      if (!(e instanceof RegistryNotFoundError)) throw e
      throw new RegistryNotFoundError(
        `"${nameOrUrl}" isn't in the registry (${source}). Run "solark list" to see what's available.`
      )
    }
  }
  const parsed = registryItemSchema.safeParse(json)
  if (!parsed.success) {
    throw new Error(`"${nameOrUrl}" is not a valid registry item: ${parsed.error.message}`)
  }
  return parsed.data
}

/**
 * A bare name missing from a custom registry falls back to the registry bundled with the CLI, so
 * third-party items can depend on solark's own components ("card", "utils") by name.
 */
async function getItemWithFallback(source: string, name: string, style: string) {
  try {
    return await getRegistryItem(source, name, style)
  } catch (e) {
    const bundled = bundledRegistry()
    const bareName = !isUrl(name) && !name.endsWith(".json")
    if (!(e instanceof RegistryNotFoundError) || !bareName || path.resolve(source) === bundled) throw e
    try {
      return await getRegistryItem(bundled, name, style)
    } catch {
      throw e
    }
  }
}

/**
 * Fetch the items and, recursively, their registryDependencies.
 * Returns them dependencies-first, each once.
 */
export async function resolveRegistryTree(
  source: string,
  names: string[],
  style: string
): Promise<RegistryItem[]> {
  const ordered: RegistryItem[] = []
  const visiting = new Set<string>()
  const done = new Set<string>()

  async function visit(name: string) {
    if (done.has(name) || visiting.has(name)) return
    visiting.add(name)
    const item = await getItemWithFallback(source, name, style)
    for (const dep of item.registryDependencies ?? []) await visit(dep)
    visiting.delete(name)
    done.add(name)
    if (!ordered.some((i) => i.name === item.name)) ordered.push(item)
  }

  for (const name of names) await visit(name)
  return ordered
}
