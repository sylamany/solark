/**
 * Port registry components from Solid 1 + Ark UI v5 (main branch) to Solid 2 + Ark UI v6 (this
 * branch). Use it after merging main: when a component conflicts, take main's version of the file
 * and run this on it instead of resolving the conflict by hand.
 *
 *   bun scripts/port-solid2.ts [files or folders...]   (default: apps/www/registry/default/ui)
 *
 * What it does (each step is a no-op on code that's already ported, so it's safe to re-run):
 * - `const [local, others] = splitProps(props, ["a", "b"])` → `const others = omit(props, "a", "b")`,
 *   with `local.x` → `props.x` in that function
 * - `mergeProps(` → `merge(`, and the matching imports
 * - `solid-js/web` → `@solidjs/web`; `JSX` and `ComponentProps` types now come from `@solidjs/web`
 * - `lucide-solid` → `@lucide/solid`
 * - Ark v6: popup positioners get `class="z-50"` (overlays no longer set a z-index), and Select
 *   items are wrapped in the new `Select.List` part (it carries role="listbox" and keyboard focus)
 *
 * Not covered (do these by hand): `createEffect(fn)` → `createEffect(track, run)`,
 * `onMount` → `onSettled`, and boolean `aria-*` values, which Solid 2 types as "true"/"false".
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import path from "node:path"

const SPLIT = /const \[local, others\] = splitProps\((\w+), \[([^\]]*)\]\)/s

export function portSolid2(source: string, file = ""): string {
  // per function, so `local.` maps to that function's props variable
  let s = source
    .split(/^(?=function |export function |const \w+ = \()/m)
    .map((part) => {
      const m = part.match(SPLIT)
      if (!m) return part
      const keys = m[2]!.split(/\s+/).join(" ").trim().replace(/,$/, "")
      return part.replace(SPLIT, `const others = omit(${m[1]}, ${keys})`).replace(/\blocal\./g, `${m[1]}.`)
    })
    .join("")
  s = s.replace(/\bmergeProps\(/g, "merge(")

  // solid-js imports: renamed helpers in, moved types out
  const moved: string[] = []
  s = s.replace(/import \{([^}]*)\} from "solid-js"\n?/s, (_all, names: string) => {
    const kept: string[] = []
    for (const raw of names.split(",").map((n) => n.trim()).filter(Boolean)) {
      const name = raw === "mergeProps" ? "merge" : raw === "splitProps" ? "omit" : raw
      if (/^type (JSX|ComponentProps)$/.test(name)) moved.push(name)
      else if (!kept.includes(name)) kept.push(name)
    }
    return kept.length ? `import { ${kept.join(", ")} } from "solid-js"\n` : ""
  })
  if (/\bomit\(/.test(s) && !/import \{[^}]*\bomit\b[^}]*\} from "solid-js"/.test(s)) {
    s = `import { omit } from "solid-js"\n${s}`
  }
  s = s.replaceAll('"solid-js/web"', '"@solidjs/web"').replaceAll('"lucide-solid"', '"@lucide/solid"')
  if (moved.length) {
    const web = s.match(/import \{([^}]*)\} from "@solidjs\/web"/)
    if (web) s = s.replace(web[0], `import {${web[1]!.trimEnd()}, ${moved.join(", ")} } from "@solidjs/web"`)
    else s = s.replace(/^(import [^\n]*\n)(?!import)/m, `$1import { ${moved.join(", ")} } from "@solidjs/web"\n`)
  }
  s = s.replace("mount?: Node", "mount?: Element")

  // Ark UI v6 structure
  s = s.replace(
    /<(\w+)Primitive\.Positioner data-slot="([\w-]+)-positioner">/g,
    '<$1Primitive.Positioner data-slot="$2-positioner" class="z-50">'
  )
  if (path.basename(file) === "select.tsx" && !s.includes("SelectPrimitive.List")) {
    s = s.replace(
      "          {props.children}\n        </SelectPrimitive.Content>",
      '          <SelectPrimitive.List data-slot="select-list">{props.children}</SelectPrimitive.List>\n        </SelectPrimitive.Content>'
    )
  }
  return s
}

function files(target: string): string[] {
  if (statSync(target).isDirectory()) {
    return readdirSync(target).flatMap((f) => files(path.join(target, f)))
  }
  return /\.tsx?$/.test(target) ? [target] : []
}

if (import.meta.main) {
  const targets = process.argv.slice(2)
  for (const file of (targets.length ? targets : ["apps/www/registry/default/ui"]).flatMap(files)) {
    const before = readFileSync(file, "utf8")
    const after = portSolid2(before, file)
    if (after !== before) {
      writeFileSync(file, after)
      console.log(`ported ${file}`)
    }
    const left = after.match(/\blocal\.|splitProps|mergeProps|solid-js\/web|lucide-solid/g)
    if (left) console.log(`  ! ${file} still has: ${[...new Set(left)].join(", ")}`)
  }
}
