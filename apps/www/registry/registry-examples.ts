import type { RegistryItem } from "../../../packages/cli/src/registry/schema"
import { ui_items } from "./registry-ui"

/** One demo per component, like shadcn's registry/examples. The docs site renders these. */
export const examples: RegistryItem[] = ui_items.map((ui) => ({
  name: `${ui.name}-demo`,
  type: "registry:example",
  description: `An example of ${ui.name}.`,
  registryDependencies: [ui.name],
  files: [
    {
      path: `registry/default/examples/${ui.name}-demo.tsx`,
      type: "registry:example",
    },
  ],
}))
