# solark

Copy-in UI components for **SolidJS**, built on **Ark UI**, styled with **Tailwind CSS v4**,
and managed with **bun**. It works like shadcn/ui: a CLI copies each component's source into
your project, so you own it. A docs site (like shadcn's) shows every component live.

## Use it

The package isn't on npm yet, so link it once from this folder:

```bash
bun install && bun run build
cd packages/cli && bun link     # puts the `solark` command on your PATH
```

Then, inside any Solid + Tailwind v4 project:

```bash
solark init            # components.json, theme variables, cn() helper, base packages
solark add button dialog select
solark add --all
solark list            # what's available (● = installed here)
solark view button     # the registry JSON before adding it
solark diff            # your copies vs the registry
solark build           # build your own registry.json into installable items
```

Once published: `bunx solark add button`. The CLI runs on bun and installs packages with the
project's own package manager (bun when it can't tell).

Supported: SolidJS 1.9 with Tailwind CSS v4. Solid 2 isn't supported yet (Ark UI and
vite-plugin-solid still target Solid 1). `tailwind.prefix` is only partly supported.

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
```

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
