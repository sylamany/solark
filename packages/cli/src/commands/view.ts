import path from "node:path"

import { Command } from "commander"

import { getRegistryItem, getRegistrySource } from "../registry/api"
import { getConfig } from "../utils/get-config"
import { handleError } from "../utils/logger"

export const view = new Command()
  .name("view")
  .description("print registry items as JSON before adding them")
  .argument("<items...>", "item names, paths or URLs")
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .option("-r, --registry <source>", "registry folder or URL")
  .action(async (items: string[], opts: { cwd: string; registry?: string }) => {
    try {
      const config = getConfig(path.resolve(opts.cwd))
      const source = getRegistrySource(opts.registry, config?.registry)
      const style = config?.style ?? "default"
      const out = []
      for (const name of items) out.push(await getRegistryItem(source, name, style))
      console.log(JSON.stringify(out.length === 1 ? out[0] : out, null, 2))
    } catch (e) {
      handleError(e)
    }
  })
