import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"

import { cancel, intro, isCancel, outro, select, text } from "@clack/prompts"
import { Command } from "commander"

import type { RawConfig } from "../registry/schema"
import { addComponents } from "../utils/add-components"
import {
  CONFIG_FILE,
  CONFIG_SCHEMA_URL,
  getRawConfig,
  resolveConfigPaths,
} from "../utils/get-config"
import { handleError, highlighter, logger } from "../utils/logger"
import { readPackageJson } from "../utils/package-manager"
import { getAliasPrefix } from "../utils/resolve-alias"

export const BASE_COLORS = ["neutral", "zinc", "slate", "stone", "gray"] as const

interface InitOptions {
  yes?: boolean
  defaults?: boolean
  force?: boolean
  cwd: string
  registry?: string
  css?: string
  baseColor?: string
  install: boolean
  silent?: boolean
}

const CSS_CANDIDATES = [
  "src/index.css",
  "src/app.css",
  "src/App.css",
  "src/styles.css",
  "src/global.css",
  "src/globals.css",
  "src/styles/globals.css",
  "app/app.css",
  "styles/globals.css",
]

function findCssFile(cwd: string): string {
  for (const c of CSS_CANDIDATES) {
    if (existsSync(path.join(cwd, c))) {
      const content = readFileSync(path.join(cwd, c), "utf8")
      if (/@import\s+["']tailwindcss["']/.test(content)) return c
    }
  }
  for (const c of CSS_CANDIDATES) if (existsSync(path.join(cwd, c))) return c
  return existsSync(path.join(cwd, "src")) ? "src/index.css" : "index.css"
}

function checkViteAlias(cwd: string, prefix: string): boolean {
  const vite = readdirSync(cwd).find((f) => /^vite\.config\.(t|j|mt|mj)s$/.test(f)) ??
    readdirSync(cwd).find((f) => /^app\.config\.(t|j)s$/.test(f))
  if (!vite) return false
  const content = readFileSync(path.join(cwd, vite), "utf8")
  if (content.includes("alias") || content.includes("tsconfigPaths") || vite.startsWith("app.config")) return false
  logger.warn(
    `${vite} has no import alias. Add one so "${prefix}/..." imports resolve:\n\n` +
      highlighter.dim(
        `  resolve: { alias: { "${prefix}": path.resolve(import.meta.dirname, "./src") } }`
      )
  )
  return true
}

export const init = new Command()
  .name("init")
  .description("set up your project for components: components.json, styles and utils")
  .argument("[components...]", "components to add right after setup")
  .option("-y, --yes", "skip confirmation prompts", false)
  .option("-d, --defaults", "use the default configuration", false)
  .option("-f, --force", "overwrite an existing components.json", false)
  .option("-c, --cwd <cwd>", "the working directory", process.cwd())
  .option("-r, --registry <source>", "registry folder or URL to install from")
  .option("--css <path>", "path to your Tailwind CSS file")
  .option("-b, --base-color <color>", `base color: ${BASE_COLORS.join(", ")}`)
  .option("--no-install", "don't install npm dependencies")
  .option("-s, --silent", "mute output", false)
  .action(async (components: string[], opts: InitOptions) => {
    try {
      const cwd = path.resolve(opts.cwd)
      const ask = process.stdin.isTTY === true && !opts.yes && !opts.defaults
      if (!opts.silent) intro(highlighter.bold("solark init"))

      let warned = false
      const warn = (message: string) => {
        warned = true
        logger.warn(message)
      }

      const pkg = readPackageJson(cwd)
      if (!pkg) {
        logger.error(`No package.json in ${cwd}. Create a Solid project first.`)
        process.exit(1)
      }
      const deps = { ...pkg.dependencies, ...pkg.devDependencies }
      if (!deps["solid-js"]) {
        warn("solid-js isn't in package.json. These components are for SolidJS projects.")
      }
      const major = (range: unknown) => {
        const m = String(range ?? "").match(/(\d+)/)
        return m ? Number(m[1]) : null
      }
      const solidMajor = major(deps["solid-js"])
      const solidMinor = Number(String(deps["solid-js"] ?? "").match(/\d+\.(\d+)/)?.[1] ?? NaN)
      // Ark UI builds but crashes at runtime on Solid 1.6 and older (tested 1.5.9, 1.6.16).
      if (solidMajor === 1 && solidMinor < 7) {
        logger.error(
          `This project uses solid-js ${deps["solid-js"]}. solark needs Solid 1.7 or newer: ` +
            'Ark UI crashes on older versions. Update with "solid-js": "~1.9.9".'
        )
        process.exit(1)
      }
      if (solidMajor !== null && solidMajor >= 2) {
        logger.error(
          `This project uses solid-js ${deps["solid-js"]}, but solark targets Solid 1.x for now: the ` +
            "Solid 2 version of Ark UI (v6) isn't published yet. Create a Solid 1 project instead " +
            '(see the Installation docs), or use "solid-js": "~1.9.9" with "vite-plugin-solid".'
        )
        process.exit(1)
      }
      if (!deps["tailwindcss"]) {
        warn("tailwindcss isn't in package.json. The components are styled with Tailwind CSS v4.")
      } else if ((major(deps["tailwindcss"]) ?? 4) < 4) {
        warn(
          `This project uses tailwindcss ${deps["tailwindcss"]}. The components need Tailwind CSS v4 (CSS-first config).`
        )
      }

      const existing = getRawConfig(cwd)
      if (existing && !opts.force) {
        logger.info(`${CONFIG_FILE} already exists; keeping it (use --force to replace it).`)
      }

      let config: RawConfig
      if (existing && !opts.force) {
        config = existing
      } else {
        const detected = getAliasPrefix(cwd)
        let prefix = detected ?? "~"
        if (!detected) {
          warn(
            `No import alias found in tsconfig.json. Add this to compilerOptions:\n\n` +
              highlighter.dim(`  "paths": { "~/*": ["./src/*"] }`)
          )
        }
        let css = opts.css ?? findCssFile(cwd)
        let baseColor = opts.baseColor ?? "neutral"

        if (ask) {
          const color = await select({
            message: "Which base color would you like to use?",
            options: BASE_COLORS.map((c) => ({ value: c, label: c })),
            initialValue: baseColor,
          })
          if (isCancel(color)) return cancel("Cancelled.")
          baseColor = color
          const cssAnswer = await text({
            message: "Where is your global CSS file?",
            initialValue: css,
          })
          if (isCancel(cssAnswer)) return cancel("Cancelled.")
          css = cssAnswer
          const prefixAnswer = await text({
            message: "Which import alias points at your source folder?",
            initialValue: prefix,
          })
          if (isCancel(prefixAnswer)) return cancel("Cancelled.")
          prefix = prefixAnswer
        }
        if (!BASE_COLORS.includes(baseColor as (typeof BASE_COLORS)[number])) {
          throw new Error(`Unknown base color "${baseColor}". Use one of: ${BASE_COLORS.join(", ")}`)
        }

        config = {
          $schema: CONFIG_SCHEMA_URL,
          style: "default",
          tsx: true,
          tailwind: { css, baseColor, cssVariables: true, prefix: "" },
          iconLibrary: "lucide",
          aliases: {
            components: `${prefix}/components`,
            utils: `${prefix}/lib/utils`,
            ui: `${prefix}/components/ui`,
            lib: `${prefix}/lib`,
            hooks: `${prefix}/hooks`,
          },
          ...(opts.registry ? { registry: opts.registry } : {}),
        }
        writeFileSync(path.join(cwd, CONFIG_FILE), `${JSON.stringify(config, null, 2)}\n`)
        logger.success(`Wrote ${CONFIG_FILE}`)
        if (checkViteAlias(cwd, prefix)) warned = true
      }

      const resolved = resolveConfigPaths(cwd, config)
      const result = await addComponents(
        ["index", `theme-${config.tailwind.baseColor}`, ...components],
        resolved,
        {
          registry: opts.registry,
          yes: true,
          overwrite: false,
          skipInstall: !opts.install,
          silent: opts.silent,
        }
      )
      if (result.failedInstalls.length) {
        process.exitCode = 1
        if (!opts.silent) outro(highlighter.error("Setup incomplete: install the missing packages (see above)."))
      } else if (!opts.silent) {
        outro(
          warned
            ? `Set up, but check the warnings above. Then add components with ${highlighter.info("solark add button")}`
            : `Project ready. Add components with ${highlighter.info("solark add button")}`
        )
      }
    } catch (e) {
      handleError(e)
    }
  })
