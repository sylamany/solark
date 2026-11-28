import path from "node:path"

import { isCancel, multiselect } from "@clack/prompts"
import { Command } from "commander"

import { getRegistryIndex, getRegistrySource } from "../registry/api"
import { addComponents } from "../utils/add-components"
import { CONFIG_FILE, getConfig } from "../utils/get-config"
import { handleError, highlighter, logger } from "../utils/logger"

interface AddCommandOptions {
  yes?: boolean
  overwrite?: boolean
  cwd: string
  all?: boolean
  path?: string
  registry?: string
  dryRun?: boolean
  install: boolean
  silent?: boolean
}

export const add = new Command()
  .name("add")
  .description("add components and their dependencies to your project")
  .argument("[components...]", "names, paths or URLs of registry items")
  .option("-y, --yes", "skip confirmation prompts", false)
  .option("-o, --overwrite", "overwrite existing files", false)
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .option("-a, --all", "add every ui component", false)
  .option("-p, --path <path>", "the folder to add the components to")
  .option("-r, --registry <source>", "registry folder or URL to install from")
  .option("--dry-run", "show what would change without writing anything", false)
  .option("--no-install", "don't install npm dependencies")
  .option("-s, --silent", "mute output", false)
  .action(async (components: string[], opts: AddCommandOptions) => {
    try {
      const cwd = path.resolve(opts.cwd)
      const config = getConfig(cwd)
      if (!config) {
        logger.error(
          `No ${CONFIG_FILE} found in ${cwd}. Run ${highlighter.info("solark init")} first.`
        )
        process.exit(1)
      }
      if (opts.path) {
        config.resolvedPaths.ui = path.resolve(cwd, opts.path)
        config.resolvedPaths.components = path.resolve(cwd, opts.path)
      }
      const source = getRegistrySource(opts.registry, config.registry)

      let names = components
      if (opts.all || names.length === 0) {
        const index = await getRegistryIndex(source)
        const ui = index.filter((i) => i.type === "registry:ui").map((i) => i.name)
        if (opts.all) names = ui
        else if (!process.stdin.isTTY || opts.yes) {
          logger.error("Name at least one component, or use --all.")
          process.exit(1)
        } else {
          const picked = await multiselect({
            message: "Which components would you like to add?",
            options: index
              .filter((i) => i.type === "registry:ui")
              .map((i) => ({ value: i.name, label: i.name, hint: i.description })),
            required: true,
          })
          if (isCancel(picked)) process.exit(0)
          names = picked
        }
      }

      const result = await addComponents(names, config, {
        registry: opts.registry,
        overwrite: opts.overwrite,
        yes: opts.yes,
        dryRun: opts.dryRun,
        skipInstall: !opts.install,
        silent: opts.silent,
      })
      if (result.failedInstalls.length) process.exitCode = 1
    } catch (e) {
      handleError(e)
    }
  })
