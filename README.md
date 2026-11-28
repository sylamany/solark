# solark

Copy-in UI components for **SolidJS**, built on **Ark UI**, styled with **Tailwind CSS v4**,
and managed with **bun**. It works like shadcn/ui: a CLI copies each component's source into
your project, so you own it. A docs site (like shadcn's) shows every component live.

**Docs and live examples:** https://sylamany.github.io/solark (the registry is served at `/r`).

## Use it

Inside any Solid + Tailwind v4 project ([npm package](https://www.npmjs.com/package/solark)):

```bash
npx solark init            # components.json, theme variables, cn() helper, base packages
npx solark add button dialog select
npx solark add --all
npx solark list            # what's available (● = installed here)
npx solark view button     # the registry JSON before adding it
npx solark diff            # your copies vs the registry
npx solark build           # build your own registry.json into installable items
```

`bunx`, `pnpm dlx` and `yarn dlx` work too. The CLI runs on Node or bun and installs packages with
the project's own package manager, picked from its lockfile (bun when there is none).

To work on the CLI itself, link your local copy instead: `bun run build`, then
`cd packages/cli && bun link` puts `solark` on your PATH.

Supported (this `solid-2` branch): Solid 2 (`solid-js` and `@solidjs/web` ^2, with
`@solidjs/vite-plugin`), Ark UI v6 and Tailwind CSS v4. `solark init` stops on Solid 1 projects and
points them to solark 0.1 (the `main` branch). `tailwind.prefix` is only partly supported.

Start with `bun create vite@latest my-app -- --template solid-ts` (a Solid 2 project).

## The solid-2 branch

This branch is `main` ported to Solid 2 and Ark UI v6. It waits for Ark UI v6 to be published:
until then `bun install` can't resolve `@ark-ui/solid@^6.0.0` (npm's only 6.x, `6.0.0-next.0`, still
targets Solid 1), and CI on this branch reports that and skips the tests.

**Try it now** with an Ark UI build from Ark's `v6` branch (kept outside the repo, e.g. in
`../solark-solid2-trial/`). Don't commit the resulting `package.json` / `bun.lock` changes:

```bash
bun scripts/use-local-ark.ts ../solark-solid2-trial/ark-ui-solid-6.0.0-next.0-v6src.51b1596.tgz
bun run build
bun run test:fixture -- --ark ../solark-solid2-trial/ark-ui-solid-6.0.0-next.0-v6src.51b1596.tgz --browser
git checkout -- apps/www/package.json bun.lock      # undo the local Ark before committing
```

**When Ark UI v6 is published**, the daily "Ark UI v6 watch" workflow (on `main`) notices, pins the
new version (`bun scripts/check-ark-v6.ts --apply`), updates `bun.lock`, runs the type-check, build
and the fixture + browser test on Solid 2, and opens a pull request from `solid-2-ark-v6` into
`main` with the results. Review it, merge, and release it as a new major version.

**Keeping this branch current:** merge `main` into it regularly. If a component conflicts, take
`main`'s version of the file and run `bun scripts/port-solid2.ts <file>`; it repeats the mechanical
part of the port (splitProps → omit, mergeProps → merge, solid-js/web → @solidjs/web, lucide-solid →
@lucide/solid, Ark v6 `Select.List` and positioner z-index). Site code (`apps/www/src`) needs the
Solid 2 changes by hand: `createEffect(track, run)`, `onMount` → `onSettled`.

## Layout (mirrors shadcn)

| shadcn (React)                               | solark (Solid)                                  |
| -------------------------------------------- | ----------------------------------------------- |
| `packages/shadcn` — the CLI                  | `packages/cli` — the `solark` CLI               |
| `apps/www` — docs site                       | `apps/www` — docs site (Vite + Solid)           |
| `apps/www/registry/new-york/ui/*.tsx`        | `apps/www/registry/default/ui/*.tsx`            |
| `apps/www/registry/new-york/example/*.tsx`   | `apps/www/registry/default/examples/*-demo.tsx` |
| `registry/registry-ui.ts`, `registry-lib.ts` | same names (+ `registry-examples.ts`)           |
| `scripts/build-registry.ts` → `public/r`     | same; also copied into `packages/cli/registry`  |
| `components.json`                            | same fields (`style`, `tailwind`, `aliases`)    |

## Develop

```bash
bun install
bun run build          # registry → CLI → docs site (written to dist/)
bun run typecheck      # CLI + registry + site
bun run test:fixture   # sample Vite + Solid app: init, add --all, type-check, bundle, diff
bun run test:fixture -- --browser          # …then use every component in headless Firefox
bun run test:fixture -- --solid "~1.7.0"   # try another solid-js version
```

CI (`.github/workflows/ci.yml`) runs the type-check and build, then the fixture test with
`--browser` on Solid 1.7 and 1.9, on every push and pull request.

## Releasing

- **Docs site:** every push to `main` builds and publishes it to GitHub Pages
  (`.github/workflows/pages.yml`). One-time setup: Settings → Pages → Source: "GitHub Actions";
  Pages needs the repository to be public (or a paid plan).
- **CLI on npm:** change `version` in `packages/cli/package.json` and push it to `main`. The release
  workflow (`.github/workflows/release.yml`) sees a version that has no `v<version>` tag yet, runs the
  type-check, build and fixture + browser test, **stages** the release on npm (with provenance),
  then creates the `v<version>` tag and a GitHub release. The staged version goes live once you
  approve it with 2FA: npmjs.com → solark → Staged, or `npm stage approve <stage-id>`. If you
  reject it, delete the tag and GitHub release. Prereleases (`1.0.0-next.0`) go to npm's `next` tag. Other
  edits to that file don't release anything. npm trusts this workflow through
  [Trusted Publishing](https://docs.npmjs.com/trusted-publishers) (set on the package's npm settings
  page: GitHub Actions, `sylamany/solark`, `release.yml`, permission "npm stage publish"), so no
  npm token is stored anywhere.

## Branches

| Branch    | What it is |
| --------- | ---------- |
| `main`    | Solid 1.x (1.7+) with Ark UI v5. What users get. All normal work happens here. |
| `solid-2` | `main` ported to Solid 2 with Ark UI v6 (this branch). See "The solid-2 branch" above. |

The "Ark UI v6 watch" workflow (`.github/workflows/ark-v6-watch.yml`) checks npm daily. Once Ark UI
v6 with Solid 2 support is published, it pins it on a copy of `solid-2`, runs the full test suite
and opens a pull request into `main` with the results. You can also run it by hand from the
Actions tab.

## Open the docs site

A small TypeScript script serves the built site and opens your browser:

```bash
bun run dev                                # live-reload dev server (Vite) at http://localhost:5173
bun run start                              # serves dist/ on 127.0.0.1 and opens your browser
bun run start -- --screenshot shot.png     # headless picture of the home page (Firefox or Chromium)
```

`bun run build` also compiles that script into a standalone program, `bin/solark-docs`
(same options), so the site can be opened without bun installed. Or serve `dist/` with any
static file server.

## Logo

The solark mark is two swooshes around a four-point star; the wordmark is Poppins SemiBold
(outlined, so no font is loaded). Colours: ink `#0B0B0F` on light, white on dark.

- `apps/www/src/components/logo.tsx`: `Logo` (mark only) and `LogoLockup` (mark + "solark")
  as inline SVG in `currentColor`, so they follow the light/dark toggle. The header uses
  `<LogoLockup class="h-6 w-auto" />`.
- `apps/www/public/logo.svg`: SVG favicon, white mark on a black rounded tile (same as `favicon.ico`).
- `apps/www/public/favicon.ico` (16/32/48), `apple-touch-icon.png`, `icon-192.png`,
  `icon-512.png`, `icon-512-maskable.png` and `site.webmanifest`: browser and install icons.
- `apps/www/public/solark-og-light.png`, `solark-og-dark.png`: 1200×630 social cards. Add
  `<meta property="og:image" content="https://<your-domain>/solark-og-dark.png">` to
  `index.html` once the site has a domain (crawlers need an absolute URL).

The full logo kit (all sizes, light/dark, PDF/EPS, generator script) is kept outside this repo.

## Porting a shadcn component

See the "Porting from shadcn" page in the docs site: copy the React file into
`registry/default/ui`, swap Radix parts for Ark UI parts, `className` → `class`,
destructuring → `splitProps`, add it to `registry/registry-ui.ts`, write a demo, `bun run build`.
