#!/usr/bin/env node
import { createRequire } from "node:module"

import { Command } from "commander"

import { add } from "./commands/add"
import { build } from "./commands/build"
import { diff } from "./commands/diff"
import { init } from "./commands/init"
import { list } from "./commands/list"
import { view } from "./commands/view"

process.on("SIGINT", () => process.exit(0))
process.on("SIGTERM", () => process.exit(0))

// package.json sits one level up from both src/ and dist/
const VERSION: string = createRequire(import.meta.url)("../package.json").version

async function main() {
  const program = new Command()
    .name("solark")
    .description("add Ark UI powered SolidJS components to your project")
    .version(VERSION, "-v, --version", "display the version number")

  program
    .addCommand(init)
    .addCommand(add)
    .addCommand(list)
    .addCommand(view)
    .addCommand(diff)
    .addCommand(build)

  await program.parseAsync(process.argv)
}

main()
