import { existsSync } from "node:fs"
import path from "node:path"

import { Command } from "commander"

import { getRegistryIndex, getRegistrySource } from "../registry/api"
import { getConfig } from "../utils/get-config"
import { handleError, highlighter, logger } from "../utils/logger"
import { resolveFileTarget } from "../utils/updaters/update-files"

export const list = new Command()
  .name("list")
  .description("list the components in the registry")
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .option("-r, --registry <source>", "registry folder or URL")
  .option("-t, --type <type>", "only this type (ui, lib, style, theme...)")
  .option("--json", "print JSON", false)
  .action(
    async (opts: { cwd: string; registry?: string; type?: string; json?: boolean }) => {
      try {
        const cwd = path.resolve(opts.cwd)
        const config = getConfig(cwd)
        const source = getRegistrySource(opts.registry, config?.registry)
        let index = await getRegistryIndex(source)
        if (opts.type) {
          const t = opts.type.startsWith("registry:") ? opts.type : `registry:${opts.type}`
          index = index.filter((i) => i.type === t)
        }
        const rows = index.map((item) => {
          const installed =
            !!config &&
            (item.files ?? []).length > 0 &&
            (item.files ?? []).every((f) =>
              existsSync(resolveFileTarget({ ...f, content: undefined }, config))
            )
          return { name: item.name, type: item.type, description: item.description ?? "", installed }
        })
        if (opts.json) {
          console.log(JSON.stringify(rows, null, 2))
          return
        }
        logger.info(highlighter.dim(`Registry: ${source}`))
        const width = Math.max(...rows.map((r) => r.name.length), 4)
        for (const r of rows) {
          const mark = r.installed ? highlighter.success("●") : highlighter.dim("○")
          logger.info(
            `${mark} ${r.name.padEnd(width)}  ${highlighter.dim(r.type.replace("registry:", "").padEnd(6))}  ${r.description}`
          )
        }
        if (config) logger.info(highlighter.dim("\n● installed in this project"))
      } catch (e) {
        handleError(e)
      }
    }
  )
