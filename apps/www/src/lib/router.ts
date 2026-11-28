import { createSignal } from "solid-js"

/** A tiny hash router: "#/docs/components/button" -> "/docs/components/button". */
const read = () => (location.hash.replace(/^#/, "") || "/").split("?")[0] || "/"

const [path, setPath] = createSignal(read())

window.addEventListener("hashchange", () => {
  setPath(read())
  window.scrollTo({ top: 0 })
})

export { path }

export function href(to: string) {
  return `#${to}`
}

export function navigate(to: string) {
  location.hash = to
}
