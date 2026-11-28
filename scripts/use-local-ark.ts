/**
 * Use a local Ark UI build (a .tgz built from Ark's v6 branch) while Ark UI v6 isn't on npm:
 * points apps/www's @ark-ui/solid at the file and runs `bun install`. For trying the solid-2
 * branch locally only; don't commit the result. Undo with:
 *
 *   git checkout -- apps/www/package.json bun.lock
 *
 *   bun scripts/use-local-ark.ts ../solark-solid2-trial/ark-ui-solid-6.0.0-next.0-v6src.51b1596.tgz
 */
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const tgz = process.argv[2] ? path.resolve(process.argv[2]) : ""
if (!tgz || !existsSync(tgz)) {
  console.error(`Usage: bun scripts/use-local-ark.ts <path to @ark-ui/solid .tgz>${tgz ? `\nNot found: ${tgz}` : ""}`)
  process.exit(1)
}

const file = path.join(root, "apps/www/package.json")
const pkg = readFileSync(file, "utf8")
const pattern = /"@ark-ui\/solid": "[^"]*"/
if (!pattern.test(pkg)) throw new Error("No @ark-ui/solid dependency in apps/www/package.json")
writeFileSync(file, pkg.replace(pattern, `"@ark-ui/solid": "file:${tgz}"`))
console.log(`apps/www now uses ${tgz}`)

const res = spawnSync("bun", ["install"], { cwd: root, stdio: "inherit" })
console.log("\nUndo before committing: git checkout -- apps/www/package.json bun.lock")
process.exit(res.status ?? 1)
