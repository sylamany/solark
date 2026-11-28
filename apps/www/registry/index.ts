import type { Registry } from "../../../packages/cli/src/registry/schema"
import { examples } from "./registry-examples"
import { lib } from "./registry-lib"
import { styles } from "./registry-styles"
import { themes } from "./registry-themes"
import { ui_items } from "./registry-ui"

export const registry: Registry = {
  $schema: "https://solark.local/schema/registry.json",
  name: "solark",
  homepage: "https://example.com",
  items: [...styles, ...lib, ...themes, ...ui_items, ...examples],
}
