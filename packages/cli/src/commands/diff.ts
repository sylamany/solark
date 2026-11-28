import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

import { Command } from "commander"
import { createTwoFilesPatch } from "diff"
import pc from "picocolors"

import { getRegistryIndex, getRegistryItem, getRegistrySource } from "../registry/api"
import { transform } from "../transformers"
import { CONFIG_FILE, getConfig } from "../utils/get-config"
import { handleError, highlighter, logger } from "../utils/logger"
import { resolveFileTarget } from "../utils/updaters/update-files"

function colorize(patch: string) {
  return patch
    .split("\n")
    .map((l) =>
      l.startsWith("+") && !l.startsWith("+++")
        ? pc.green(l)
        : l.startsWith("-") && !l.startsWith("---")
          ? pc.red(l)
          : l.startsWith("@@")
            ? pc.cyan(l)
            : l
    )
    .join("\n")
}

export const diff = new Command()
  .name("diff")
  .description("compare your copies of components with the registry")
  .argument("[component]", "the component to compare (all installed ones by default)")
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .option("-r, --registry <source>", "registry folder or URL")
  .action(async (component: string | undefined, opts: { cwd: string; registry?: string }) => {
    try {
      const cwd = path.resolve(opts.cwd)
      const config = getConfig(cwd)
      if (!config) {
        logger.error(`No ${CONFIG_FILE} found in ${cwd}.`)
        process.exit(1)
      }
      const source = getRegistrySource(opts.registry, config.registry)
      const names = component
        ? [component]
        : (await getRegistryIndex(source))
            .filter((i) => i.type === "registry:ui")
            .map((i) => i.name)

      let changed = 0
      for (const name of names) {
        const item = await getRegistryItem(source, name, config.style)
        for (const file of item.files ?? []) {
          const target = resolveFileTarget(file, config)
          if (!existsSync(target)) continue
          const local = readFileSync(target, "utf8")
          const upstream = transform(file.content ?? "", config)
          if (local === upstream) continue
          changed++
          const rel = path.relative(cwd, target)
          logger.info(highlighter.bold(`\n${name}`) + highlighter.dim(` (${rel})`))
          logger.info(colorize(createTwoFilesPatch(`${rel} (local)`, `${rel} (registry)`, local, upstream)))
        }
      }
      if (changed === 0) logger.success("Everything matches the registry.")
      else logger.info(highlighter.dim(`\n${changed} file(s) differ. Update with: solark add <name> --overwrite`))
    } catch (e) {
      handleError(e)
    }
  })
