import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import solid from "@solidjs/vite-plugin"

// The docs site (like shadcn's apps/www). It renders the registry components directly.
export default defineConfig({
  base: "./",
  plugins: [solid(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname) },
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "../../dist"),
    emptyOutDir: true,
  },
})
