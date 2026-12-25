# solark

Copy-in UI components for **SolidJS**, built on **Ark UI** and styled with **Tailwind CSS v4**.

It works like shadcn/ui: instead of installing a component library, the `solark` CLI copies each
component's source into your project, so you own it and can change it freely.

**Docs and live examples:** https://sylamany.github.io/solark

## Quick start

In a Solid + Tailwind CSS v4 project with an import alias (see the
[installation guide](https://sylamany.github.io/solark/#/docs/installation)):

```bash
npx solark init                 # set up components.json, theme variables and the cn() helper
npx solark add button dialog    # add components (or: npx solark add --all)
```

Then use them like any other component:

```tsx
import { Button } from "~/components/ui/button"

export default function App() {
  return <Button variant="outline">Click me</Button>
}
```

`bunx`, `pnpm dlx` and `yarn dlx` work too. Packages are installed with your project's own package
manager.

Starting a new project? `bun create vite@latest my-app -- --template solid-ts` gives you a Solid 2
project; then add Tailwind CSS v4.

## CLI

| Command                 | What it does                                               |
| ----------------------- | ---------------------------------------------------------- |
| `solark init`           | Set up a project for solark                                |
| `solark add <names...>` | Copy components into your project (`--all` for every one)  |
| `solark list`           | Show available components (● = installed)                  |
| `solark view <name>`    | Print a component's registry entry before adding it        |
| `solark diff`           | Compare your copies with the registry                      |
| `solark build`          | Build your own registry                                    |

## Components

Accordion, Avatar, Badge, Button, Card, Checkbox, Color Picker, Combobox, Date Picker, Dialog,
Floating Panel, Input, Label, Menu, Navigation Menu, Pagination, Popover, Progress, QR Code,
Radio Group, Scroll Area, Select, Separator, Sheet, Sidebar, Signature Pad, Slider, Switch, Tabs,
Textarea, Toast, Tooltip.

Each one has live examples and an API reference in the [docs](https://sylamany.github.io/solark).

## Requirements

- SolidJS 2 (`solid-js` and `@solidjs/web` ^2, with `@solidjs/vite-plugin`)
- Ark UI v6
- Tailwind CSS v4

For Solid 1.7–1.9 projects, use solark from the `main` branch: `npx solark@0 init`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development, tests, releases and branches.

## Acknowledgements

solark stands on the work of these projects:

- [shadcn/ui](https://ui.shadcn.com) by [@shadcn](https://github.com/shadcn): the copy-in approach,
  the CLI and registry design, and the component styles that solark ports to Solid.
- [Ark UI](https://ark-ui.com) and [Zag.js](https://zagjs.com) by the
  [Chakra UI](https://github.com/chakra-ui) team: the accessible, headless primitives behind every
  interactive component.
- [SolidJS](https://www.solidjs.com): the reactive UI library solark is built for.
- [Tailwind CSS](https://tailwindcss.com): the styling.
- [Lucide](https://lucide.dev): the icons.
- [class-variance-authority](https://cva.style), [tailwind-merge](https://github.com/dcastil/tailwind-merge)
  and [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css): component variants, class
  merging and animations.

## License

[MIT](LICENSE)
