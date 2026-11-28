import path from "node:path"

import { spinner } from "@clack/prompts"

import { getRegistrySource, resolveRegistryTree } from "../registry/api"
import type { Config, RegistryItem } from "../registry/schema"
import { highlighter, logger } from "./logger"
import { installDependencies, missingDependencies } from "./package-manager"
import { updateCss } from "./updaters/update-css"
import { updateFiles, type FileChange } from "./updaters/update-files"

export interface AddOptions {
  registry?: string
  overwrite?: boolean
  yes?: boolean
  dryRun?: boolean
  skipInstall?: boolean
  silent?: boolean
}

export interface AddResult {
  items: RegistryItem[]
  files: FileChange[]
  dependencies: string[]
  devDependencies: string[]
  css: { file: string; changed: boolean } | null
  /** Install commands that failed; the caller should exit non-zero. */
  failedInstalls: string[]
}

const interactive = () => process.stdout.isTTY === true

export async function addComponents(
  names: string[],
  config: Config,
  opts: AddOptions
): Promise<AddResult> {
  const source = getRegistrySource(opts.registry, config.registry)
  const cwd = config.resolvedPaths.cwd

  const s = interactive() && !opts.silent ? spinner() : null
  s?.start("Checking registry")
  const items = await resolveRegistryTree(source, names, config.style)
  s?.stop(`Resolved ${items.length} item(s): ${items.map((i) => i.name).join(", ")}`)

  const files = await updateFiles(items, config, opts)

  const failedInstalls: string[] = []
  const deps = missingDependencies(cwd, items.flatMap((i) => i.dependencies ?? []))
  const devDeps = missingDependencies(cwd, items.flatMap((i) => i.devDependencies ?? []))
  if (!opts.dryRun && !opts.skipInstall) {
    for (const [list, dev] of [
      [deps, false],
      [devDeps, true],
    ] as const) {
      if (list.length === 0) continue
      const sp = interactive() && !opts.silent ? spinner() : null
      sp?.start(`Installing ${list.join(", ")}`)
      const res = installDependencies(cwd, list, { dev, silent: true })
      if (res.ok) sp?.stop(`Installed ${list.join(", ")}`)
      else {
        sp?.error("Installing dependencies failed")
        failedInstalls.push(res.command)
        logger.error(
          `${res.command} failed:\n${res.output.slice(-2000)}\n\n` +
            `The component files were written, but these packages are missing. Fix the error above, then run:\n  ${res.command}`
        )
      }
    }
  }

  const needsCss = items.some((i) => i.cssVars || i.css)
  const isStyle = items.some((i) => i.type === "registry:style")
  const css = needsCss
    ? updateCss(config.resolvedPaths.tailwindCss, items, {
        dryRun: opts.dryRun,
        imports: isStyle ? ["tailwindcss", "tw-animate-css"] : undefined,
      })
    : null

  const result = { items, files, dependencies: deps, devDependencies: devDeps, css, failedInstalls }
  if (!opts.silent) report(result, cwd, opts)
  return result
}

function report(result: AddResult, cwd: string, opts: AddOptions) {
  const verb = (done: string) => (opts.dryRun ? `would be ${done}` : done)
  const group = (status: FileChange["status"]) => result.files.filter((f) => f.status === status)
  const created = group("created")
  const updated = group("updated")
  const skipped = group("skipped")
  const identical = group("identical")
  if (created.length) {
    logger.success(`${created.length} file(s) ${verb("created")}:`)
    for (const f of created) logger.info(`  - ${f.path}`)
  }
  if (updated.length) {
    logger.success(`${updated.length} file(s) ${verb("updated")}:`)
    for (const f of updated) logger.info(`  - ${f.path}`)
  }
  if (identical.length) {
    logger.info(highlighter.dim(`${identical.length} file(s) already up to date.`))
  }
  if (skipped.length) {
    logger.warn(
      `${skipped.length} file(s) skipped because they already exist (use --overwrite):`
    )
    for (const f of skipped) logger.info(`  - ${f.path}`)
  }
  if (result.css?.changed) {
    logger.success(
      `${opts.dryRun ? "Would update" : "Updated"} ${path.relative(cwd, result.css.file)}`
    )
  }
  if (opts.dryRun && (result.dependencies.length || result.devDependencies.length)) {
    logger.info(
      `Would install: ${[...result.dependencies, ...result.devDependencies].join(", ")}`
    )
  }
  if (opts.skipInstall && (result.dependencies.length || result.devDependencies.length)) {
    logger.warn(
      `Install these yourself: ${[...result.dependencies, ...result.devDependencies].join(" ")}`
    )
  }
}
