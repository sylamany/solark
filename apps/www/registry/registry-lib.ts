import type { RegistryItem } from "../../../packages/cli/src/registry/schema"

export const lib: RegistryItem[] = [
  {
    name: "utils",
    type: "registry:lib",
    description: "The cn() helper that merges Tailwind classes.",
    dependencies: ["clsx", "tailwind-merge"],
    files: [{ path: "registry/default/lib/utils.ts", type: "registry:lib" }],
  },
]
