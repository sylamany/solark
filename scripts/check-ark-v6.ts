/**
 * Is the Solid 2 version of Ark UI (v6) on npm yet?
 *
 *   bun scripts/check-ark-v6.ts           prints the newest 6.x that peers on solid-js 2, or exits 1
 *   bun scripts/check-ark-v6.ts --apply   also pins that version in apps/www/package.json and the
 *                                         registry (registry-ui.ts, registry-styles.ts)
 *
 * `^6.0.0` doesn't match prereleases, so when only a `6.0.0-next.N` that supports Solid 2 exists,
 * --apply pins `^6.0.0-next.N` (which also accepts later prereleases and 6.0.0 itself).
 * Ark's early 6.0.0-next.0 still targets Solid 1, which is why the peer range is checked.
 */
import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

interface Packument {
  versions: Record<string, { peerDependencies?: Record<string, string> }>
}

/** "1.2.3-next.4" -> comparable tuple; releases sort after their prereleases. */
function parse(v: string): [number, number, number, number, number] {
  const m = v.match(/^(\d+)\.(\d+)\.(\d+)(?:-[a-z]+\.?(\d+))?/)
  if (!m) return [0, 0, 0, 0, 0]
  return [+m[1]!, +m[2]!, +m[3]!, m[4] === undefined ? 1 : 0, m[4] === undefined ? 0 : +m[4]]
}
const newer = (a: string, b: string) => {
  const [x, y] = [parse(a), parse(b)]
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i]! > y[i]!
  return false
}

export async function latestArkV6(): Promise<string | null> {
  const res = await fetch("https://registry.npmjs.org/@ark-ui/solid")
  if (!res.ok) throw new Error(`npm registry: ${res.status} ${res.statusText}`)
  const pkg = (await res.json()) as Packument
  let best: string | null = null
  for (const [version, meta] of Object.entries(pkg.versions)) {
    if (!version.startsWith("6.")) continue
    const solid = meta.peerDependencies?.["solid-js"] ?? ""
    if (!/(^|[^\d.])2\./.test(solid)) continue // must require Solid 2 (e.g. ">=2.0.0-rc.19", "^2.0.0")
    if (!best || newer(version, best)) best = version
  }
  return best
}

export function pin(version: string) {
  const spec = `^${version}`
  const edits: [string, RegExp, string][] = [
    ["apps/www/package.json", /"@ark-ui\/solid": "[^"]*"/, `"@ark-ui/solid": "${spec}"`],
    ["apps/www/registry/registry-ui.ts", /const ARK = "@ark-ui\/solid@[^"]*"/, `const ARK = "@ark-ui/solid@${spec}"`],
    ["apps/www/registry/registry-styles.ts", /"@ark-ui\/solid@[^"]*"/, `"@ark-ui/solid@${spec}"`],
  ]
  for (const [rel, pattern, replacement] of edits) {
    const file = path.join(root, rel)
    const before = readFileSync(file, "utf8")
    if (!pattern.test(before)) throw new Error(`Couldn't find the Ark UI version in ${rel}`)
    writeFileSync(file, before.replace(pattern, replacement))
    console.log(`pinned ${spec} in ${rel}`)
  }
}

if (import.meta.main) {
  const version = await latestArkV6()
  if (!version) {
    console.log("Ark UI v6 with Solid 2 support isn't on npm yet.")
    process.exit(1)
  }
  console.log(version)
  if (process.argv.includes("--apply")) pin(version)
}
