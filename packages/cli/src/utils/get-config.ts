import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

import { rawConfigSchema, SITE_URL, type Config, type RawConfig } from "../registry/schema"
import { resolveAlias } from "./resolve-alias"

export const CONFIG_FILE = "components.json"
export const CONFIG_SCHEMA_URL = `${SITE_URL}/schema.json`

export function getRawConfig(cwd: string): RawConfig | null {
  const file = path.join(cwd, CONFIG_FILE)
  if (!existsSync(file)) return null
  const json = JSON.parse(readFileSync(file, "utf8"))
  const parsed = rawConfigSchema.safeParse(json)
  if (!parsed.success) {
    throw new Error(
      `Invalid ${CONFIG_FILE}:\n${parsed.error.issues
        .map((i) => `  - ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`
    )
  }
  return parsed.data
}

export function resolveConfigPaths(cwd: string, raw: RawConfig): Config {
  const components = resolveAlias(raw.aliases.components, cwd)
  const utilsFile = resolveAlias(raw.aliases.utils, cwd)
  const ui = raw.aliases.ui
    ? resolveAlias(raw.aliases.ui, cwd)
    : path.join(components, "ui")
  const lib = raw.aliases.lib
    ? resolveAlias(raw.aliases.lib, cwd)
    : path.dirname(utilsFile)
  const hooks = raw.aliases.hooks
    ? resolveAlias(raw.aliases.hooks, cwd)
    : path.join(path.dirname(components), "hooks")
  return {
    ...raw,
    resolvedPaths: {
      cwd,
      tailwindCss: path.resolve(cwd, raw.tailwind.css),
      components,
      ui,
      utils: utilsFile,
      lib,
      hooks,
    },
  }
}

export function getConfig(cwd: string): Config | null {
  const raw = getRawConfig(cwd)
  return raw ? resolveConfigPaths(cwd, raw) : null
}

/** The alias used for ui imports, defaulting to "<components>/ui". */
export function uiAlias(config: RawConfig): string {
  return config.aliases.ui ?? `${config.aliases.components}/ui`
}
