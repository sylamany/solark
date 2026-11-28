import { z } from "zod"

/**
 * The registry format mirrors shadcn's so items can be ported one to one.
 * The only difference is the framework: files are SolidJS + Ark UI.
 */

/** The docs site; it also serves the registry (/r) and the JSON schemas (/schema.json, /schema/*). */
export const SITE_URL = "https://sylamany.github.io/solark"

export const registryItemTypeSchema = z.enum([
  "registry:lib",
  "registry:block",
  "registry:component",
  "registry:ui",
  "registry:hook",
  "registry:page",
  "registry:file",
  "registry:theme",
  "registry:style",
  "registry:example",
])

export type RegistryItemType = z.infer<typeof registryItemTypeSchema>

export const registryItemFileSchema = z.object({
  path: z.string(),
  content: z.string().optional(),
  type: registryItemTypeSchema,
  target: z.string().optional(),
})

export type RegistryItemFile = z.infer<typeof registryItemFileSchema>

export const registryItemCssVarsSchema = z.object({
  theme: z.record(z.string(), z.string()).optional(),
  light: z.record(z.string(), z.string()).optional(),
  dark: z.record(z.string(), z.string()).optional(),
})

export type RegistryItemCssVars = z.infer<typeof registryItemCssVarsSchema>

export const registryItemSchema = z.object({
  $schema: z.string().optional(),
  name: z.string(),
  type: registryItemTypeSchema,
  title: z.string().optional(),
  description: z.string().optional(),
  author: z.string().optional(),
  dependencies: z.array(z.string()).optional(),
  devDependencies: z.array(z.string()).optional(),
  registryDependencies: z.array(z.string()).optional(),
  files: z.array(registryItemFileSchema).optional(),
  cssVars: registryItemCssVarsSchema.optional(),
  /** Raw CSS appended once to the project's stylesheet (keyframes, utilities). */
  css: z.string().optional(),
  categories: z.array(z.string()).optional(),
  docs: z.string().optional(),
  meta: z.record(z.string(), z.any()).optional(),
})

export type RegistryItem = z.infer<typeof registryItemSchema>

export const registrySchema = z.object({
  $schema: z.string().optional(),
  name: z.string(),
  homepage: z.string().optional(),
  items: z.array(registryItemSchema),
})

export type Registry = z.infer<typeof registrySchema>

/** index.json: every item without file contents. */
export const registryIndexSchema = z.array(
  registryItemSchema.extend({
    files: z
      .array(registryItemFileSchema.omit({ content: true }))
      .optional(),
  })
)

export type RegistryIndex = z.infer<typeof registryIndexSchema>

/** components.json in the user's project. */
export const rawConfigSchema = z.object({
  $schema: z.string().optional(),
  style: z.string().default("default"),
  tsx: z.boolean().default(true),
  tailwind: z.object({
    css: z.string(),
    baseColor: z.string().default("neutral"),
    cssVariables: z.boolean().default(true),
    prefix: z.string().default("").optional(),
  }),
  iconLibrary: z.string().default("lucide").optional(),
  aliases: z.object({
    components: z.string(),
    utils: z.string(),
    ui: z.string().optional(),
    lib: z.string().optional(),
    hooks: z.string().optional(),
  }),
  /** Where components come from: a folder or an http(s) address of a built registry. */
  registry: z.string().optional(),
})

export type RawConfig = z.infer<typeof rawConfigSchema>

export type Config = RawConfig & {
  resolvedPaths: {
    cwd: string
    tailwindCss: string
    components: string
    ui: string
    utils: string
    lib: string
    hooks: string
  }
}
