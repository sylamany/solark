# solark

Copy-in UI components for **SolidJS**, built on **Ark UI** and styled with **Tailwind CSS v4**.
Like shadcn/ui: the CLI copies each component's source into your project, so you own it.

**Docs and live examples:** https://sylamany.github.io/solark

## Use it

In a Solid + Tailwind CSS v4 project with an import alias (see the
[Installation guide](https://sylamany.github.io/solark/#/docs/installation)):

```bash
npx solark init                 # components.json, theme variables, cn() helper, base packages
npx solark add button dialog    # add components (or: add --all)
npx solark list                 # what's available
npx solark diff                 # your copies vs the registry
```

`bunx`, `pnpm dlx` and `yarn dlx` work too. Packages are installed with your project's own package
manager.

Supported: SolidJS 1.7 or newer 1.x with Tailwind CSS v4. Solid 2 support will follow once Ark UI's
Solid 2 version (v6) is published.

## License

MIT
