import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts", "src/registry/schema.ts"],
  format: ["esm"],
  target: "node20",
  clean: true,
  dts: true,
  sourcemap: true,
  shims: false,
})
