import { createEffect, createSignal } from "solid-js"

import { themes } from "../../registry/registry-themes"

export type Mode = "light" | "dark"
export const baseColors = themes.map((t) => t.name.replace(/^theme-/, ""))

const stored = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const [mode, setMode] = createSignal<Mode>(
  document.documentElement.classList.contains("dark") ? "dark" : "light"
)
const [baseColor, setBaseColor] = createSignal(stored("solark-color") ?? "neutral")

// Solid 2 effects: the first function tracks, the second applies the side effect.
createEffect(mode, (m) => {
  document.documentElement.classList.toggle("dark", m === "dark")
  try {
    localStorage.setItem("solark-mode", m)
  } catch {}
})

// Apply the chosen base colour by setting the same CSS variables a theme item adds.
createEffect(
  () => ({ color: baseColor(), m: mode() }),
  ({ color, m }) => {
  const theme = themes.find((t) => t.name === `theme-${color}`)
  const vars = theme?.cssVars?.[m] ?? {}
  const root = document.documentElement.style
  for (const [k, v] of Object.entries(vars)) root.setProperty(`--${k}`, v)
  try {
    localStorage.setItem("solark-color", color)
  } catch {}
  }
)

export { mode, setMode, baseColor, setBaseColor }

export function themeSwatch(color: string, key = "primary", m: Mode = "light") {
  return themes.find((t) => t.name === `theme-${color}`)?.cssVars?.[m]?.[key] ?? "#000"
}

export function themeCss(color: string) {
  const vars = themes.find((t) => t.name === `theme-${color}`)?.cssVars ?? {}
  const block = (sel: string, v: Record<string, string> = {}) =>
    `${sel} {\n${Object.entries(v).map(([k, val]) => `  --${k}: ${val};`).join("\n")}\n}`
  return `${block(":root", vars.light)}\n\n${block(".dark", vars.dark)}`
}
