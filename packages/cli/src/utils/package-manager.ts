import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

export function getPackageManager(cwd: string): PackageManager {
  let dir = path.resolve(cwd)
  while (true) {
    if (existsSync(path.join(dir, "bun.lockb")) || existsSync(path.join(dir, "bun.lock"))) return "bun"
    if (existsSync(path.join(dir, "pnpm-lock.yaml"))) return "pnpm"
    if (existsSync(path.join(dir, "yarn.lock"))) return "yarn"
    if (existsSync(path.join(dir, "package-lock.json"))) return "npm"
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  const agent = process.env.npm_config_user_agent ?? ""
  if (agent.startsWith("pnpm")) return "pnpm"
  if (agent.startsWith("yarn")) return "yarn"
  if (agent.startsWith("npm")) return "npm"
  // solark is a bun-first tool: bun unless the project says otherwise.
  return "bun"
}

export function readPackageJson(cwd: string): Record<string, any> | null {
  const file = path.join(cwd, "package.json")
  if (!existsSync(file)) return null
  return JSON.parse(readFileSync(file, "utf8"))
}

/** Package name without a version: "@ark-ui/solid@5" -> "@ark-ui/solid". */
export function packageName(spec: string): string {
  const at = spec.lastIndexOf("@")
  return at > 0 ? spec.slice(0, at) : spec
}

export function missingDependencies(cwd: string, deps: string[]): string[] {
  const pkg = readPackageJson(cwd)
  const have = new Set([
    ...Object.keys(pkg?.dependencies ?? {}),
    ...Object.keys(pkg?.devDependencies ?? {}),
  ])
  return [...new Set(deps)].filter((d) => !have.has(packageName(d)))
}

export function installDependencies(
  cwd: string,
  deps: string[],
  opts: { dev?: boolean; silent?: boolean } = {}
): { ok: boolean; command: string; output: string } {
  if (deps.length === 0) return { ok: true, command: "", output: "" }
  const pm = getPackageManager(cwd)
  const verb = pm === "npm" ? "install" : "add"
  const args = [verb, ...(opts.dev ? [pm === "npm" ? "--save-dev" : "-D"] : []), ...deps]
  const res = spawnSync(pm, args, {
    cwd,
    encoding: "utf8",
    shell: process.platform === "win32",
    stdio: opts.silent ? "pipe" : ["ignore", "pipe", "pipe"],
  })
  return {
    ok: res.status === 0,
    command: `${pm} ${args.join(" ")}`,
    output: `${res.stdout ?? ""}${res.stderr ?? ""}`,
  }
}
