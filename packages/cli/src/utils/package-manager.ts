import { spawnSync } from "node:child_process"
import { existsSync, readFileSync, statSync } from "node:fs"
import path from "node:path"

export type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

const LOCKFILES: [string, PackageManager][] = [
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["package-lock.json", "npm"],
]

/** The package manager that launched solark (npx, bunx, pnpm dlx, yarn dlx), if any. */
function agentPackageManager(): PackageManager | null {
  const agent = process.env.npm_config_user_agent ?? ""
  for (const pm of ["pnpm", "yarn", "bun", "npm"] as const) if (agent.startsWith(pm)) return pm
  return null
}

const installed = new Map<PackageManager, boolean>()
export function isInstalled(pm: PackageManager): boolean {
  if (!installed.has(pm)) {
    const res = spawnSync(pm, ["--version"], { stdio: "ignore", shell: process.platform === "win32" })
    installed.set(pm, !res.error && res.status === 0)
  }
  return installed.get(pm)!
}

/**
 * The project's package manager: from its lockfile (nearest folder that has one). A template can
 * ship one lockfile while the user installs with another, so with several lockfiles the one
 * matching the launching tool wins, else the most recently written. A package manager that isn't
 * installed is skipped in favour of one that is.
 */
export function getPackageManager(cwd: string): PackageManager {
  const candidates: PackageManager[] = []
  let dir = path.resolve(cwd)
  while (true) {
    const found = LOCKFILES.filter(([file]) => existsSync(path.join(dir, file)))
      .map(([file, pm]) => ({ pm, mtime: statSync(path.join(dir, file)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime)
    if (found.length) {
      const agent = agentPackageManager()
      const preferred = found.find((f) => f.pm === agent)
      if (preferred) candidates.push(preferred.pm)
      candidates.push(...found.map((f) => f.pm))
      break
    }
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  const agent = agentPackageManager()
  if (agent) candidates.push(agent)
  // solark is a bun-first tool: bun unless the project says otherwise, then npm.
  candidates.push("bun", "npm")
  const unique = [...new Set(candidates)]
  return unique.find(isInstalled) ?? unique[0]!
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
  const output = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim()
  return {
    ok: !res.error && res.status === 0,
    command: `${pm} ${args.join(" ")}`,
    output:
      output ||
      (res.error
        ? `Could not run ${pm}: ${(res.error as NodeJS.ErrnoException).code === "ENOENT" ? "it isn't installed or isn't on your PATH" : res.error.message}`
        : `${pm} exited with code ${res.status}`),
  }
}
