import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

import { Command } from "commander"

import { registrySchema, type RegistryIndex, type RegistryItem, SITE_URL } from "../registry/schema"
import { handleError, logger } from "../utils/logger"

export interface BuildOptions {
  cwd: string
  registryFile: string
  output: string
  style: string
}

/**
 * Read registry.json, inline each file's content and write one JSON file per item plus an
 * index.json — the same layout the CLI reads from (a folder or a website).
 */
export function buildRegistry(opts: BuildOptions): { items: number; output: string } {
  const registryPath = path.resolve(opts.cwd, opts.registryFile)
  if (!existsSync(registryPath)) throw new Error(`No registry file at ${registryPath}`)
  const registry = registrySchema.parse(JSON.parse(readFileSync(registryPath, "utf8")))
  const outDir = path.resolve(opts.cwd, opts.output)
  const styleDir = path.join(outDir, "styles", opts.style)
  mkdirSync(styleDir, { recursive: true })

  const index: RegistryIndex = []
  for (const item of registry.items) {
    const built: RegistryItem = {
      $schema: `${SITE_URL}/schema/registry-item.json`,
      ...item,
      files: (item.files ?? []).map((file) => {
        const abs = path.resolve(opts.cwd, file.path)
        if (!existsSync(abs)) throw new Error(`${item.name}: missing file ${file.path}`)
        return { ...file, content: readFileSync(abs, "utf8") }
      }),
    }
    writeFileSync(path.join(styleDir, `${item.name}.json`), `${JSON.stringify(built, null, 2)}\n`)
    index.push({
      ...item,
      files: (item.files ?? []).map(({ content: _c, ...rest }) => rest),
    })
  }
  writeFileSync(path.join(outDir, "index.json"), `${JSON.stringify(index, null, 2)}\n`)
  writeFileSync(
    path.join(outDir, "registry.json"),
    `${JSON.stringify({ name: registry.name, homepage: registry.homepage, style: opts.style, items: index.length }, null, 2)}\n`
  )
  return { items: registry.items.length, output: outDir }
}

export const build = new Command()
  .name("build")
  .description("build a registry.json into item files the CLI can install from")
  .argument("[registry]", "path to registry.json", "./registry.json")
  .option("-o, --output <path>", "destination folder", "./public/r")
  .option("-s, --style <style>", "style name the items belong to", "default")
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .action((registryFile: string, opts: { output: string; style: string; cwd: string }) => {
    try {
      const res = buildRegistry({
        cwd: path.resolve(opts.cwd),
        registryFile,
        output: opts.output,
        style: opts.style,
      })
      logger.success(`Built ${res.items} item(s) into ${res.output}`)
    } catch (e) {
      handleError(e)
    }
  })
