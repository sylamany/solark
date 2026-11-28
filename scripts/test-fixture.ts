// End-to-end test: copy the sample Solid app, run `init` and `add --all` with the built CLI,
// drop in a page that uses every component, then type-check and bundle it.
// Flags: --solid <range> (solid-js version), --ark <version|file.tgz> (Ark UI to use),
// --browser (also test the built app in Firefox), --keep-modules (reuse node_modules).
import { spawnSync, type SpawnSyncOptions } from "node:child_process"
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const template = path.join(root, "fixtures/solid-app-template")
const work = path.join(root, "fixtures/.tmp/solid-app")
const cli = path.join(root, "packages/cli/dist/index.js")

const keepModules = process.argv.includes("--keep-modules")
let failures = 0

function run(label: string, cmd: string, args: string[], opts: SpawnSyncOptions = {}) {
  process.stdout.write(`\n▶ ${label}\n`)
  const res = spawnSync(cmd, args, { cwd: work, ...opts, encoding: "utf8" })
  const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim()
  if (out) console.log(out.split("\n").slice(-40).join("\n"))
  if (res.status !== 0) {
    failures++
    console.log(`✖ ${label} failed (exit ${res.status})`)
  } else console.log(`✔ ${label}`)
  return { status: res.status, out }
}

function check(label: string, ok: boolean) {
  if (ok) console.log(`✔ ${label}`)
  else {
    failures++
    console.log(`✖ ${label}`)
  }
}

if (!existsSync(cli)) {
  console.error("Build the CLI first: bun run build")
  process.exit(1)
}

const modules = path.join(work, "node_modules")
const savedModules = keepModules && existsSync(modules)
if (existsSync(work)) {
  for (const entry of ["src", "components.json", "package.json", "bun.lock"]) {
    rmSync(path.join(work, entry), { recursive: true, force: true })
  }
  if (!savedModules) rmSync(work, { recursive: true, force: true })
}
cpSync(template, work, { recursive: true, filter: (src) => !src.includes(`${path.sep}demo`) })

// --solid <range>: try another solid-js version (e.g. ^2) in the sample app.
const solidArg = process.argv.indexOf("--solid")
const solidRange = solidArg > 0 ? process.argv[solidArg + 1] : undefined
if (solidRange) {
  const pkgFile = path.join(work, "package.json")
  const p = JSON.parse(readFileSync(pkgFile, "utf8"))
  p.dependencies["solid-js"] = solidRange
  writeFileSync(pkgFile, `${JSON.stringify(p, null, 2)}\n`)
  console.log(`Using solid-js ${solidRange}`)
}

run("bun install (sample app)", "bun", ["install"])

// --ark <spec>: install this @ark-ui/solid first (a version, or a local .tgz built from Ark's v6
// branch while v6 isn't on npm). The CLI then sees it's installed and leaves it alone.
const arkArg = process.argv.indexOf("--ark")
const arkSpec = arkArg > 0 ? process.argv[arkArg + 1] : undefined
if (arkSpec) {
  const spec = /^[.~/]/.test(arkSpec) || arkSpec.endsWith(".tgz") ? path.resolve(arkSpec) : `@ark-ui/solid@${arkSpec}`
  run(`install Ark UI (${arkSpec})`, "bun", ["add", spec])
}
run("solark init", "bun", [cli, "init", "--yes"])
check("components.json written", existsSync(path.join(work, "components.json")))
const css = readFileSync(path.join(work, "src/index.css"), "utf8")
check("CSS has theme variables", css.includes(":root") && css.includes(".dark") && css.includes("@theme inline"))
check("CSS imports tw-animate-css", css.includes('@import "tw-animate-css"'))
check("utils installed", existsSync(path.join(work, "src/lib/utils.ts")))

run("solark add --all", "bun", [cli, "add", "--all", "--yes"])
const button = readFileSync(path.join(work, "src/components/ui/button.tsx"), "utf8")
check("imports rewritten to ~/lib/utils", button.includes('from "~/lib/utils"') && !button.includes("@/registry"))
const pkg = JSON.parse(readFileSync(path.join(work, "package.json"), "utf8"))
for (const dep of ["@ark-ui/solid", "clsx", "tailwind-merge", "class-variance-authority", "@lucide/solid", "tw-animate-css"]) {
  check(`dependency ${dep} installed`, !!pkg.dependencies?.[dep])
}

cpSync(path.join(template, "demo/App.tsx"), path.join(work, "src/App.tsx"))
run("type-check sample app", "bun", ["x", "tsc", "--noEmit", "-p", "."])
run("bundle sample app", "bun", ["x", "vite", "build", "--logLevel", "warn"])
check("bundle written", existsSync(path.join(work, "dist/index.html")))

const again = run("add button again", "bun", [cli, "add", "button", "--yes"])
check("second add reports up to date", /up to date/.test(again.out))
const d = run("solark diff", "bun", [cli, "diff"])
check("diff reports no changes", /matches the registry/.test(d.out))
run("solark list", "bun", [cli, "list"])

// --browser: also open the built app in headless Firefox and use every component.
if (process.argv.includes("--browser")) {
  run("browser test", "bun", [path.join(root, "scripts/test-browser.ts"), work])
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed")
process.exit(failures ? 1 : 0)
