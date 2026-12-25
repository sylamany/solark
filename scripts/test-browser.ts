/**
 * Browser test for a built sample app (the fixture's demo page with every component): serves its
 * dist/ with `vite preview`, drives a headless Firefox over WebDriver BiDi and uses each component.
 * A build can pass while the app crashes at runtime (Solid 1.6 does), so CI runs this too.
 *
 *   bun scripts/test-browser.ts <project-dir> [--screenshot out.png]
 *
 * Needs Firefox (set FIREFOX to its path if it isn't on PATH). Selectors accept both Ark UI v5
 * (data-scope/data-part) and v6 (data-<component>-<part>) attributes.
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { createServer } from "node:net"
import { tmpdir } from "node:os"
import path from "node:path"

const dir = path.resolve(process.argv[2] ?? "fixtures/.tmp/solid-app")
const shotArg = process.argv.indexOf("--screenshot")
const screenshot = shotArg > 0 ? process.argv[shotArg + 1] : undefined

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const freePort = () =>
  new Promise<number>((resolve) => {
    const srv = createServer().listen(0, "127.0.0.1", () => {
      const port = (srv.address() as { port: number }).port
      srv.close(() => resolve(port))
    })
  })

function findFirefox(): string {
  if (process.env.FIREFOX) return process.env.FIREFOX
  for (const name of ["firefox", "firefox-esr"]) {
    const res = spawnSync("which", [name], { encoding: "utf8" })
    if (res.status === 0 && res.stdout.trim()) return res.stdout.trim()
  }
  throw new Error("Firefox not found. Install it or set FIREFOX=/path/to/firefox.")
}

/** Wait until `output()` contains `text`, or fail after `ms`. */
async function waitFor(output: () => string, text: string | RegExp, ms: number, what: string) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    const out = output()
    if (typeof text === "string" ? out.includes(text) : text.test(out)) return out
    await sleep(100)
  }
  throw new Error(`Timed out waiting for ${what}:\n${output().slice(-1000)}`)
}

/** Wait until `url` responds, or fail after `ms` (showing the server's output). */
async function waitForHttp(url: string, ms: number, output: () => string) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).ok) return
    } catch {}
    await sleep(200)
  }
  throw new Error(`Timed out waiting for ${url}:\n${output().slice(-1000)}`)
}

function start(cmd: string, args: string[], cwd?: string) {
  const child = spawn(cmd, args, { cwd, stdio: ["ignore", "pipe", "pipe"] })
  let out = ""
  child.stdout?.on("data", (d) => (out += d))
  child.stderr?.on("data", (d) => (out += d))
  return { child, output: () => out }
}

const children: ChildProcess[] = []
const profile = mkdtempSync(path.join(tmpdir(), "solark-firefox-"))
function cleanup() {
  for (const c of children) c.kill()
  rmSync(profile, { recursive: true, force: true })
}

/** Minimal WebDriver BiDi client. */
async function bidi(port: number) {
  const ws = new WebSocket(`ws://127.0.0.1:${port}/session`)
  let id = 0
  const pending = new Map<number, (v: any) => void>()
  const errors: string[] = []
  ws.onmessage = (m) => {
    const d = JSON.parse(String(m.data))
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)!(d)
      pending.delete(d.id)
    } else if (d.method === "log.entryAdded" && d.params.level === "error") errors.push(d.params.text)
  }
  await new Promise((r, j) => {
    ws.onopen = r
    ws.onerror = j
  })
  const send = (method: string, params: object = {}) =>
    new Promise<any>((res) => {
      const i = ++id
      pending.set(i, res)
      ws.send(JSON.stringify({ id: i, method, params }))
    })
  await send("session.new", { capabilities: {} })
  await send("session.subscribe", { events: ["log.entryAdded"] })
  const context = (await send("browsingContext.getTree")).result.contexts[0].context
  /** Press a key for real (WebDriver codes: \uE00C Escape, \uE007 Enter, \uE010 End, \uE011 Home, \uE012-\uE015 Left/Up/Right/Down). */
  const key = (value: string) =>
    send("input.performActions", {
      context,
      actions: [{ type: "key", id: "kb", actions: [{ type: "keyDown", value }, { type: "keyUp", value }] }],
    })
  return {
    errors,
    close: () => ws.close(),
    viewport: (width: number, height: number) =>
      send("browsingContext.setViewport", { context, viewport: { width, height } }),
    go: (url: string) => send("browsingContext.navigate", { context, url, wait: "complete" }),
    /** Run `fn` (a function's source) in every page this tab loads from now on, before its scripts. */
    preload: (fn: string) => send("script.addPreloadScript", { functionDeclaration: fn, contexts: [context] }),
    js: async (expression: string): Promise<any> => {
      const r = await send("script.evaluate", { target: { context }, expression, awaitPromise: true })
      if (r.result?.exceptionDetails) return `ERR ${r.result.exceptionDetails.text}`
      return r.result?.result?.value
    },
    key,
    escape: () => key("\uE00C"),
    /** Press the mouse at (x, y), move it by (dx, dy) and let go, as a real drag. */
    drag: (x: number, y: number, dx: number, dy: number) =>
      send("input.performActions", {
        context,
        actions: [{
          type: "pointer", id: "mouse", parameters: { pointerType: "mouse" },
          actions: [
            { type: "pointerMove", x: Math.round(x), y: Math.round(y) },
            { type: "pointerDown", button: 0 },
            { type: "pointerMove", x: Math.round(x + dx), y: Math.round(y + dy), duration: 150 },
            { type: "pointerUp", button: 0 },
          ],
        }],
      }),
    screenshot: async (file: string) => {
      const r = await send("browsingContext.captureScreenshot", { context })
      writeFileSync(file, Buffer.from(r.result.data, "base64"))
    },
  }
}

/** `[data-scope=x][data-part=y]` (Ark v5) or `[data-x-y]` (Ark v6). */
const part = (scope: string, name: string) => `:is([data-scope=${scope}][data-part=${name}],[data-${scope}-${name}])`

let pass = 0
let fail = 0
function check(label: string, ok: unknown, detail = "") {
  if (ok) pass++
  else fail++
  console.log(`${ok ? "✔" : "✖"} ${label}${detail ? `  (${detail})` : ""}`)
}

try {
  const previewPort = await freePort()
  const preview = start("bun", ["x", "vite", "preview", "--port", String(previewPort), "--strictPort", "--host", "127.0.0.1"], dir)
  children.push(preview.child)
  // Wait for the server to answer rather than parsing its output: CI colours vite's log, which
  // splits the port number with ANSI codes.
  await waitForHttp(`http://127.0.0.1:${previewPort}/`, 30_000, preview.output)

  const bidiPort = await freePort()
  const firefox = start(findFirefox(), ["--headless", "--no-remote", "--profile", profile, "--remote-debugging-port", String(bidiPort), "about:blank"])
  children.push(firefox.child)
  await waitFor(firefox.output, "WebDriver BiDi listening", 60_000, "Firefox")

  const b = await bidi(bidiPort)
  await b.viewport(1280, 1000)
  const home = `http://127.0.0.1:${previewPort}/`
  await b.go(home)
  await sleep(800)
  const js = b.js
  /** Click a control the way a user would: Ark's triggers act on focus, then click. */
  const click = (selector: string, text?: string) =>
    js(`(() => {
      const el = [...document.querySelectorAll(${JSON.stringify(selector)})]
        .find((x) => ${text ? `x.textContent.trim() === ${JSON.stringify(text)}` : "true"})
      if (!el) return "missing"
      el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
      el.click()
      return "ok"
    })()`)
  const isOpen = (scope: string, name = "content") =>
    js(`[...document.querySelectorAll(${JSON.stringify(part(scope, name))})].some((e) => e.dataset.state === "open")`)

  // Rendering and styles
  check("all buttons rendered", (await js(`document.querySelectorAll('[data-slot=button]').length`)) >= 9)
  const slots = ["accordion", "avatar", "badge", "card", "checkbox", "color-picker", "combobox", "date-picker", "dialog-trigger", "floating-panel-trigger", "input", "label", "menu-trigger", "navigation-menu", "pagination", "popover-trigger", "progress", "qr-code", "radio-group", "scroll-area", "select-trigger", "separator", "signature-pad", "sheet-trigger", "slider", "switch", "table", "tabs", "textarea", "tooltip-trigger"]
  const missing = await js(`JSON.stringify(${JSON.stringify(slots)}.filter((s) => !document.querySelector('[data-slot=' + s + ']')))`)
  check("every component rendered", missing === "[]", missing)
  const bg = await js(`getComputedStyle(document.documentElement).getPropertyValue('--background').trim()`)
  check("theme variables loaded", String(bg).startsWith("oklch"), bg)
  check("Tailwind classes applied", (await js(`getComputedStyle(document.querySelector('[data-slot=button]')).backgroundColor`)) !== "rgba(0, 0, 0, 0)")

  // Overlays
  await click("button", "Open dialog")
  await sleep(400)
  check("Dialog opens", await js(`!!document.querySelector('[role=dialog][data-state=open]')`))
  check("Dialog has its close button", await js(`!!document.querySelector('[role=dialog] [data-slot=dialog-close]')`))
  await b.escape()
  await sleep(400)
  check("Dialog closes on Escape", await js(`!document.querySelector('[role=dialog][data-state=open]')`))
  const openSheet = `document.querySelector('[data-slot=sheet-content][data-state=open]')`
  const sheetBox = () => js(`(() => { const r = ${openSheet}.getBoundingClientRect(); return JSON.stringify({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, w: innerWidth, h: innerHeight }) })()`)
  await click("button", "Open sheet")
  await sleep(700)
  check("Sheet opens as a dialog named by its title", await js(`(() => { const c = ${openSheet}; return c?.getAttribute('role') === 'dialog' && document.getElementById(c.getAttribute('aria-labelledby'))?.textContent === 'Settings' })()`))
  const right = JSON.parse(await sheetBox())
  check("Sheet sits on the right edge", Math.abs(right.right - right.w) < 1 && right.top === 0 && Math.abs(right.bottom - right.h) < 1, JSON.stringify(right))
  check("Sheet has its close button", await js(`!!${openSheet}.querySelector('[data-slot=sheet-close] .sr-only')`))
  await click("button", "Done")
  await sleep(500)
  check("Sheet closes with SheetClose", await js(`!${openSheet}`))
  await click("button", "Open left sheet")
  await sleep(700)
  const left = JSON.parse(await sheetBox())
  check("Sheet side=left sits on the left edge", left.left === 0 && left.right < left.w, JSON.stringify(left))
  await b.escape()
  await sleep(500)
  check("Sheet closes on Escape", await js(`!${openSheet}`))

  // Popups must stack above a sticky z-40 header (Ark v6 stopped setting z-index itself)
  await js(`(() => { const d = document.createElement('div'); d.id = 'z40'; d.style.cssText = 'position:fixed;inset:0;z-index:40'; document.body.appendChild(d) })()`)
  const onTop = (slot: string) =>
    js(`(() => {
      const c = [...document.querySelectorAll('[data-slot=${slot}]')].find((e) => e.getBoundingClientRect().width > 0)
      if (!c) return false
      const r = c.getBoundingClientRect()
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
      return c.contains(top) || c.parentElement.contains(top)
    })()`)
  await click("button", "Open popover")
  await sleep(400)
  check("Popover opens", await isOpen("popover"))
  check("Popover stacks above a z-40 header", await onTop("popover-content"))
  await b.escape()
  await sleep(300)

  const openMenu = `[...document.querySelectorAll('[data-slot=menu-content][data-state=open]')]`
  await click("button", "Open menu")
  await sleep(400)
  check("Menu opens as a menu", await js(`${openMenu}.length === 1 && ${openMenu}[0].getAttribute('role') === 'menu'`))
  check("Menu stacks above a z-40 header", await onTop("menu-content"))
  check("Menu items are menuitems", await js(`${openMenu}[0].querySelectorAll('[role=menuitem]').length >= 3`))
  check("MenuCheckboxItem shows its checked state", await js(`document.querySelector('[data-slot=menu-checkbox-item]').getAttribute('aria-checked') === 'true'`))
  await click("[data-slot=menu-item]", "Profile⇧⌘P")
  await sleep(400)
  check("Picking a MenuItem closes the menu and reports its value", await js(`${openMenu}.length === 0 && document.querySelector('[data-testid=menu-picked]').textContent === 'profile'`))
  await click("button", "Open menu")
  await sleep(400)
  await click("[data-slot=menu-checkbox-item]", "Status bar")
  await sleep(400)
  check("MenuCheckboxItem toggles", await js(`document.querySelector('[data-slot=menu-checkbox-item]').getAttribute('aria-checked') === 'false'`))
  await click("button", "Open menu")
  await sleep(400)
  await click("[data-slot=menu-sub-trigger]", "More")
  await sleep(400)
  check("MenuSubTrigger opens a submenu", await js(`${openMenu}.length === 2 && ${openMenu}.some((m) => m.textContent.includes('Export'))`))
  await b.escape()
  await sleep(200)
  await b.escape()
  await sleep(400)
  check("Menu closes on Escape", await js(`${openMenu}.length === 0`))

  const navViewport = `document.querySelector('[data-slot=navigation-menu-viewport]')`
  const navShown = (text: string) =>
    js(`(() => { const v = ${navViewport}; return !!v && !v.hidden && [...v.querySelectorAll('[data-slot=navigation-menu-content]')].some((c) => !c.hidden && c.textContent.includes(${JSON.stringify(text)}) && c.getBoundingClientRect().width > 0) })()`)
  const navTrigger = (text: string) => `[...document.querySelectorAll('[data-slot=navigation-menu-trigger]')].find((t) => t.textContent.trim() === ${JSON.stringify(text)})`
  // onTop reads elementFromPoint, which only sees what is on screen
  await js(`document.querySelector('[data-slot=navigation-menu]').scrollIntoView({ block: "start" })`)
  await click("[data-slot=navigation-menu-trigger]", "Products")
  await sleep(500)
  check("NavigationMenuTrigger opens its content in the viewport", (await navShown("Analytics")) && (await js(`${navTrigger("Products")}.getAttribute('aria-expanded') === 'true'`)))
  check("NavigationMenu viewport sits under its trigger", await js(`(() => { const t = ${navTrigger("Products")}.getBoundingClientRect(); const v = ${navViewport}.getBoundingClientRect(); return v.top >= t.bottom - 1 && Math.abs(v.left - t.left) <= 2 })()`))
  check("NavigationMenu viewport stacks above a z-40 header", await onTop("navigation-menu-viewport"))
  await click("[data-slot=navigation-menu-trigger]", "Resources")
  await sleep(500)
  check("Another NavigationMenuTrigger swaps the content", (await navShown("Blog")) && !(await navShown("Analytics")))
  await b.escape()
  await sleep(500)
  check("NavigationMenu closes on Escape", await js(`(() => { const v = ${navViewport}; return !v || v.hidden || v.dataset.state === 'closed' })()`))
  check("NavigationMenuLink current marks the page", await js(`[...document.querySelectorAll('[data-slot=navigation-menu-link]')].find((l) => l.textContent.trim() === 'Docs')?.getAttribute('aria-current') === 'page'`))
  await js(`scrollTo(0, 0)`)

  const panel = `document.querySelector('[data-slot=floating-panel-content]')`
  // Objects come back from BiDi in its own serialized form; send JSON instead.
  const panelRect = async () => JSON.parse(await js(`(() => { const r = ${panel}.getBoundingClientRect(); return JSON.stringify({ x: r.x, y: r.y, w: r.width, h: r.height }) })()`))
  const panelOpen = () => js(`!!${panel} && !${panel}.hidden`)
  const panelBodyShown = () => js(`(() => { const b = document.querySelector('[data-slot=floating-panel-body]'); return !!b && !b.hidden && b.getBoundingClientRect().height > 0 })()`)
  const stage = (name: string) => js(`document.querySelector('[data-slot=floating-panel-content] [data-stage=${name}]').click()`)
  await click("button", "Open panel")
  await sleep(400)
  check("FloatingPanel opens", await panelOpen())
  check("FloatingPanel stacks above a z-40 header", await onTop("floating-panel-content"))
  check("FloatingPanel is a dialog named by its title", await js(`${panel}.getAttribute('role') === 'dialog' && document.getElementById(${panel}.getAttribute('aria-labelledby'))?.textContent === 'Notes'`))
  const r0 = await panelRect()
  const title = JSON.parse(await js(`(() => { const r = document.querySelector('[data-slot=floating-panel-title]').getBoundingClientRect(); return JSON.stringify({ x: r.x + 4, y: r.y + r.height / 2 }) })()`))
  await b.drag(title.x, title.y, 120, 80)
  await sleep(300)
  const r1 = await panelRect()
  check("FloatingPanel moves when its header is dragged", Math.abs(r1.x - r0.x - 120) <= 2 && Math.abs(r1.y - r0.y - 80) <= 2, JSON.stringify([r0, r1]))
  await b.drag(r1.x + r1.w - 2, r1.y + r1.h - 2, 60, 40)
  await sleep(300)
  const r2 = await panelRect()
  check("FloatingPanel resizes from its corner", Math.abs(r2.w - r1.w - 60) <= 2 && Math.abs(r2.h - r1.h - 40) <= 2 && Math.abs(r2.x - r1.x) <= 1, JSON.stringify([r1, r2]))
  await stage("minimized")
  await sleep(300)
  check("FloatingPanel minimizes to its header", !(await panelBodyShown()) && (await panelRect()).h < r2.h, JSON.stringify(await panelRect()))
  await stage("default")
  await sleep(300)
  const r3 = await panelRect()
  check("FloatingPanel restores its size", (await panelBodyShown()) && Math.abs(r3.w - r2.w) <= 1 && Math.abs(r3.h - r2.h) <= 1, JSON.stringify(r3))
  await stage("maximized")
  await sleep(300)
  const r4 = await panelRect()
  check("FloatingPanel maximizes to the window", r4.w >= 1270 && r4.h >= 990, JSON.stringify(r4))
  await stage("default")
  await sleep(300)
  await js(`document.querySelector('[data-slot=floating-panel-close]').click()`)
  await sleep(300)
  check("FloatingPanel closes from its close button", !(await panelOpen()))
  await click("button", "Open panel")
  await sleep(400)
  const k0 = await panelRect()
  await js(`${panel}.focus()`)
  await b.key("\uE014")
  await sleep(200)
  check("FloatingPanel moves with the arrow keys", (await panelRect()).x > k0.x, JSON.stringify([k0, await panelRect()]))
  await b.escape()
  await sleep(300)
  check("FloatingPanel closes on Escape", !(await panelOpen()))
  await click("[data-slot=select-trigger]")
  await sleep(400)
  check("Select opens", await isOpen("select"))
  check("Select stacks above a z-40 header", await onTop("select-content"))
  check("Select list has role=listbox", await js(`!!document.querySelector('[role=listbox]')`))
  // keyboard: events go to the listbox, which holds focus while open
  for (const key of ["ArrowDown", "ArrowDown", "Enter"]) {
    await js(`document.querySelector('[role=listbox]')?.dispatchEvent(new KeyboardEvent('keydown', { key: '${key}', bubbles: true, cancelable: true }))`)
    await sleep(150)
  }
  check("Select picks an option with the keyboard", (await js(`document.querySelector('[data-slot=select-trigger]').textContent`)).includes("Banana"))

  const comboInput = `document.querySelector('[data-slot=combobox-input]')`
  const comboType = (text: string) =>
    js(`(() => { const i = ${comboInput}; i.focus(); i.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); i.value = ${JSON.stringify(text)}; i.dispatchEvent(new InputEvent('input', { bubbles: true, data: ${JSON.stringify(text)} })) })()`)
  const comboItems = () => js(`JSON.stringify([...document.querySelectorAll('[data-slot=combobox-item]')].map((e) => e.textContent.trim()))`)
  await comboType("s")
  await sleep(400)
  check("Combobox opens on typing", await isOpen("combobox"))
  check("Combobox stacks above a z-40 header", await onTop("combobox-content"))
  check("Combobox filters as you type", (await comboItems()) === '["Solid","Svelte"]', await comboItems())
  await click("[data-slot=combobox-item]", "Svelte")
  await sleep(300)
  check("Combobox picks an option", (await js(`${comboInput}.value`)) === "Svelte", await js(`${comboInput}.value`))
  await click("[data-slot=combobox-trigger]")
  await sleep(400)
  check("Combobox shows every option when reopened", (await comboItems()) === '["Solid","React","Svelte","Vue"]', await comboItems())
  await b.escape()
  await sleep(300)
  await comboType("v")
  await sleep(400)
  for (const key of ["ArrowDown", "Enter"]) {
    await js(`${comboInput}.dispatchEvent(new KeyboardEvent('keydown', { key: '${key}', bubbles: true, cancelable: true }))`)
    await sleep(150)
  }
  check("Combobox picks an option with the keyboard", (await js(`${comboInput}.value`)) === "Svelte", await js(`${comboInput}.value`))
  await comboType("zzz")
  await sleep(400)
  check("Combobox shows its empty state", await js(`!!document.querySelector('[data-slot=combobox-empty]')?.textContent.includes('No framework')`))
  await b.escape()
  await sleep(300)
  await js(`document.getElementById('z40').remove()`)

  // Form controls and disclosure
  const checkbox = () => js(`document.querySelector(${JSON.stringify(part("checkbox", "root"))}).dataset.state`)
  const before = await checkbox()
  await js(`document.querySelector(${JSON.stringify(part("checkbox", "root"))}).click()`)
  await sleep(300)
  check("Checkbox toggles", before === "checked" && (await checkbox()) === "unchecked")
  await js(`document.querySelector(${JSON.stringify(part("switch", "root"))}).click()`)
  await sleep(300)
  check("Switch toggles", (await js(`document.querySelector(${JSON.stringify(part("switch", "root"))}).dataset.state`)) === "checked")
  await click("[role=tab]", "Password")
  await sleep(300)
  check("Table renders semantic parts", await js(`(() => { const t = document.querySelector('[data-slot=table]'); return t.tagName === 'TABLE' && !!t.querySelector('thead[data-slot=table-header]') && !!t.querySelector('tbody[data-slot=table-body]') && !!t.querySelector('tfoot[data-slot=table-footer]') && t.querySelector('caption[data-slot=table-caption]').textContent === 'Recent invoices' && t.parentElement.dataset.slot === 'table-container' })()`))
  check("Table highlights a selected row", await js(`(() => { const rows = document.querySelectorAll('[data-slot=table-body] [data-slot=table-row]'); return getComputedStyle(rows[1]).backgroundColor !== getComputedStyle(rows[0]).backgroundColor })()`))
  check("Tabs switch", await js(`[...document.querySelectorAll('[role=tabpanel]')].some((p) => !p.hidden && p.textContent.includes('Password settings'))`))
  await click("[data-slot=accordion-trigger]", "Is it styled?")
  await sleep(500)
  check("Accordion opens an item", await js(`document.querySelectorAll('[data-slot=accordion-trigger]')[1].getAttribute('aria-expanded') === 'true'`))
  check("Accordion chevron rotates", (await js(`getComputedStyle(document.querySelectorAll('[data-slot=accordion-trigger]')[1].lastElementChild).rotate`)) === "180deg")
  const progress = () => js(`document.querySelector('[role=progressbar]')?.getAttribute('aria-valuenow')`)
  const p0 = await progress()
  await click("button", "More")
  await sleep(300)
  check("Progress follows state", p0 === "40" && (await progress()) === "50", `${p0} → ${await progress()}`)
  await js(`(() => { const t = document.querySelector('[data-slot=tooltip-trigger]'); t.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse' })); t.dispatchEvent(new FocusEvent('focusin', { bubbles: true })) })()`)
  await sleep(600)
  check("Tooltip opens without delay", await isOpen("tooltip"))
  await click("button", "Show toast")
  await sleep(500)
  check("Toast shows", await isOpen("toast", "root"))
  await click("[data-slot=toast-close]")
  await sleep(800)
  check("Toast closes", !(await js(`!!document.querySelector('[data-slot=toast][data-state=open]')`)))
  const currentPage = () => js(`document.querySelector('[data-slot=pagination] [aria-current=page]')?.textContent.trim()`)
  // Zag v2 keeps the unavailable trigger focusable: aria-disabled instead of disabled
  check("Pagination starts on page 1", (await currentPage()) === "1" && (await js(`(() => { const b = document.querySelector('[data-slot=pagination-previous]'); return b.disabled || b.getAttribute('aria-disabled') === 'true' })()`)))
  await click("[data-slot=pagination-next]")
  await sleep(300)
  check("Pagination goes to the next page", (await currentPage()) === "2", await currentPage())
  await js(`(() => { const el = [...document.querySelectorAll('[data-slot=pagination-item]')].find((x) => x.textContent.trim() === '5'); el.focus(); el.click() })()`)
  await sleep(300)
  check("Pagination picks a page", (await currentPage()) === "5", await currentPage())
  check("Pagination keeps focus on the picked page", (await js(`document.activeElement?.textContent.trim()`)) === "5")
  const scrollViewport = (demo: string) => `document.querySelector('[data-demo=${demo}] [data-slot=scroll-area-viewport]')`
  const scrollbar = (demo: string, orientation: string) => `document.querySelector('[data-demo=${demo}] [data-slot=scroll-area-scrollbar][data-orientation=${orientation}]')`
  const thumbY = () => js(`new DOMMatrix(getComputedStyle(${scrollbar("rows", "vertical")}.firstElementChild).transform).m42`)
  const thumbY0 = await thumbY()
  await js(`${scrollViewport("rows")}.scrollTop = 200`)
  await sleep(300)
  check("ScrollArea thumb follows scrolling", thumbY0 === 0 && (await thumbY()) > 0, `${thumbY0} → ${await thumbY()}`)
  check("ScrollArea hides the native scrollbar", (await js(`getComputedStyle(${scrollViewport("rows")}).scrollbarWidth`)) === "none")
  check("ScrollArea viewport takes keyboard focus", await js(`${scrollViewport("rows")}.tabIndex === 0 && ${scrollViewport("short")}.tabIndex === -1`))
  const visibility = (demo: string) => js(`getComputedStyle(${scrollbar(demo, "vertical")}).visibility`)
  check("ScrollArea hides its scrollbar when nothing overflows", (await visibility("rows")) === "visible" && (await visibility("short")) === "hidden")
  const thumbX = () => js(`new DOMMatrix(getComputedStyle(${scrollbar("wide", "horizontal")}.firstElementChild).transform).m41`)
  await js(`${scrollViewport("wide")}.scrollTo(100, 0)`)
  await sleep(300)
  check("ScrollArea scrolls sideways", (await thumbX()) > 0, await thumbX())
  check("ScrollArea scrollbars don't overlap", await js(`${scrollbar("wide", "vertical")}.getBoundingClientRect().bottom <= ${scrollbar("wide", "horizontal")}.getBoundingClientRect().top + 0.5 && ${scrollbar("wide", "horizontal")}.getBoundingClientRect().height === 10`))
  const thumbs = (demo: string) => `[...document.querySelectorAll('[data-demo=${demo}] [data-slot=slider-thumb]')]`
  const values = (demo: string) => js(`JSON.stringify(${thumbs(demo)}.map((t) => Number(t.getAttribute('aria-valuenow'))))`)
  const box = async (selector: string) => JSON.parse(await js(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return JSON.stringify({ x: r.x, y: r.y, w: r.width, h: r.height }) })()`))
  // Focus the way a user does: headless Firefox fires no focus event for a bare .focus().
  const focusThumb = (demo: string) => js(`(() => { const t = ${thumbs(demo)}[0]; t.focus(); t.dispatchEvent(new FocusEvent('focusin', { bubbles: true })) })()`)
  // Pointer input only lands inside the viewport, so bring the sliders into it before measuring.
  await js(`document.querySelector('[data-demo=price]').scrollIntoView({ block: "center" })`)
  await sleep(200)
  check("Slider shows its default", (await values("volume")) === "[50]", await values("volume"))
  const range = await box("[data-demo=volume] [data-slot=slider-range]"), track = await box("[data-demo=volume] [data-slot=slider-track]")
  check("Slider fills up to its value", Math.abs(range.w / track.w - 0.5) < 0.02, `${range.w}/${track.w}`)
  check("Slider thumb is named by its label", await js(`(() => { const t = ${thumbs("volume")}[0]; return t.getAttribute('role') === 'slider' && document.getElementById(t.getAttribute('aria-labelledby'))?.textContent === 'Volume' })()`))
  await focusThumb("volume")
  await b.key("\uE014")
  await sleep(100)
  check("Slider steps with the arrow keys", (await values("volume")) === "[51]", await values("volume"))
  check("Slider shows its value", (await js(`document.querySelector('[data-demo=volume] [data-slot=slider-value]').textContent.trim()`)) === "51")
  await b.key("\uE010")
  await sleep(100)
  check("Slider goes to the end with End", (await values("volume")) === "[100]", await values("volume"))
  await b.key("\uE011")
  await sleep(100)
  check("Slider goes to the start with Home", (await values("volume")) === "[0]", await values("volume"))
  // Ark keeps the 16px thumb inside the track, so values run from 8px in to 8px short of the end.
  await b.drag(track.x + 8 + (track.w - 16) * 0.75, track.y + track.h / 2, 0, 0)
  await sleep(150)
  check("Slider jumps to a click on the track", (await values("volume")) === "[75]", await values("volume"))
  const thumb = await box("[data-demo=volume] [data-slot=slider-thumb]")
  await b.drag(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2, -(track.w - 16) * 0.25, 0)
  await sleep(150)
  check("Slider follows a dragged thumb", (await values("volume")) === "[50]", await values("volume"))
  check("Slider fills a form field", (await js(`document.querySelector('input[name=volume]')?.value`)) === "50")
  check("Slider range has a thumb per value", (await values("price")) === "[20,80]", await values("price"))
  check("Slider range names each thumb", await js(`${thumbs("price")}.map((t) => t.getAttribute('aria-label')).join() === 'Minimum price,Maximum price'`))
  const eq = await box("[data-demo=eq] [data-slot=slider-control]")
  check("Slider stands up when vertical", eq.h > eq.w * 4, JSON.stringify(eq))
  await focusThumb("eq")
  await b.key("\uE013")
  await sleep(100)
  check("Slider vertical goes up with ArrowUp", (await values("eq")) === "[31]", await values("eq"))

  const pad = "[data-slot=signature-pad-control]"
  const padPaths = () => js(`document.querySelectorAll('[data-slot=signature-pad-segment] path').length`)
  const padClear = `document.querySelector('[data-slot=signature-pad-clear]')`
  await js(`document.querySelector(${JSON.stringify(pad)}).scrollIntoView({ block: "center" })`)
  check("SignaturePad is a labelled drawing area", await js(`(() => { const c = document.querySelector(${JSON.stringify(pad)}); return c.getAttribute('role') === 'application' && !!c.getAttribute('aria-label') })()`))
  check("SignaturePad hides its clear button while empty", await js(`${padClear}.hidden && ${padClear}.getBoundingClientRect().width === 0`))
  const padBox = await box(pad)
  await b.drag(padBox.x + padBox.w * 0.2, padBox.y + padBox.h * 0.5, padBox.w * 0.5, -padBox.h * 0.2)
  await sleep(200)
  check("SignaturePad draws a stroke", (await padPaths()) === 1, String(await padPaths()))
  check("SignaturePad reports its strokes on draw end", (await js(`document.querySelector('[data-testid=signature-strokes]').textContent`)) === "1")
  check("SignaturePad shows its clear button after drawing", await js(`!${padClear}.hidden && ${padClear}.getBoundingClientRect().width > 0`))
  check("SignaturePad strokes take the theme's foreground", await js(`(() => { const p = document.createElement('div'); p.className = 'text-foreground'; document.body.appendChild(p); const want = getComputedStyle(p).color; p.remove(); return getComputedStyle(document.querySelector('[data-slot=signature-pad-segment]')).fill === want })()`))
  await js(`${padClear}.click()`)
  await sleep(200)
  check("SignaturePad clears", (await padPaths()) === 0 && (await js(`${padClear}.hidden`)), String(await padPaths()))
  const dateInputs = (demo: string) => js(`JSON.stringify([...document.querySelectorAll('[data-demo=${demo}] [data-slot=date-picker-input]')].map((i) => i.value))`)
  const openCalendar = `document.querySelector('[data-slot=date-picker-content][data-state=open]')`
  const heading = () => js(`${openCalendar}?.querySelector('[data-slot=date-picker-view-trigger]')?.textContent.trim()`)
  const pickDay = (day: string) =>
    js(`[...${openCalendar}.querySelectorAll('[data-slot=date-picker-day]')].find((d) => d.textContent.trim() === '${day}' && !d.hasAttribute('data-outside-range'))?.click()`)
  check("DatePicker shows its default", (await dateInputs("due")) === '["15/03/2026"]', await dateInputs("due"))
  await js(`(() => { const i = document.querySelector('[data-demo=due] [data-slot=date-picker-input]'); i.focus(); i.value = '25/04/2026' })()`)
  await b.key("\uE007")
  await sleep(200)
  check("DatePicker reads a typed date as dd/mm/yyyy", (await dateInputs("due")) === '["25/04/2026"]', await dateInputs("due"))
  await js(`(() => { const d = document.createElement('div'); d.id = 'z40'; d.style.cssText = 'position:fixed;inset:0;z-index:40'; document.body.appendChild(d) })()`)
  await click("[data-demo=due] [data-slot=date-picker-trigger]")
  await sleep(400)
  check("DatePicker opens", !!(await js(`!!${openCalendar}`)))
  check("DatePicker stacks above a z-40 header", await onTop("date-picker-content"))
  await js(`document.getElementById('z40').remove()`)
  check("DatePicker opens on the selected month", (await heading()) === "April 2026", await heading())
  check("DatePicker weeks start on Sunday", (await js(`${openCalendar}.querySelector('thead th')?.getAttribute('aria-label')`)) === "Sunday")
  check("DatePicker days show the normal cursor", (await js(`getComputedStyle(${openCalendar}.querySelector('[data-slot=date-picker-day]')).cursor`)) === "default")
  check("DatePicker marks the selected day", (await js(`${openCalendar}.querySelector('[data-slot=date-picker-day][data-selected]')?.textContent.trim()`)) === "25")
  await js(`${openCalendar}.querySelector('[data-slot=date-picker-next]').click()`)
  await sleep(200)
  check("DatePicker goes to the next month", (await heading()) === "May 2026", await heading())
  await js(`${openCalendar}.querySelector('[data-slot=date-picker-prev]').click()`)
  await sleep(200)
  check("DatePicker goes to the previous month", (await heading()) === "April 2026", await heading())
  await pickDay("10")
  await sleep(400)
  check("DatePicker picks a day and closes", (await dateInputs("due")) === '["10/04/2026"]' && !(await js(`!!${openCalendar}`)), await dateInputs("due"))
  await click("[data-demo=due] [data-slot=date-picker-trigger]")
  await sleep(400)
  await b.key("\uE014")
  await b.key("\uE007")
  await sleep(400)
  check("DatePicker picks a day with the keyboard", (await dateInputs("due")) === '["11/04/2026"]', await dateInputs("due"))
  await click("[data-demo=due] [data-slot=date-picker-trigger]")
  await sleep(400)
  await js(`${openCalendar}.querySelector('[data-slot=date-picker-view-trigger]').click()`)
  await sleep(200)
  check("DatePicker switches to months", await js(`[...${openCalendar}.querySelectorAll('[data-slot=date-picker-month]')].some((m) => m.textContent.trim() === 'Jun')`))
  await js(`[...${openCalendar}.querySelectorAll('[data-slot=date-picker-month]')].find((m) => m.textContent.trim() === 'Jun').click()`)
  await sleep(200)
  check("DatePicker goes back to days on the picked month", (await heading()) === "June 2026", await heading())
  await b.escape()
  await sleep(300)
  await click("[data-demo=trip] [data-slot=date-picker-trigger]")
  await sleep(400)
  check("DatePicker range opens on its focused month", (await heading()) === "July 2026", await heading())
  await pickDay("5")
  await sleep(150)
  await pickDay("9")
  await sleep(400)
  check("DatePicker picks a range", (await dateInputs("trip")) === '["05/07/2026","09/07/2026"]', await dateInputs("trip"))
  await b.escape()
  await sleep(300)
  const colorInput = `document.querySelector('[data-slot=color-picker-input]')`
  const hex = () => js(`${colorInput}.value.toLowerCase()`)
  const formValue = () => js(`document.querySelector('input[name=accent]')?.value`)
  check("ColorPicker shows its default", (await hex()) === "#3b82f6", await hex())
  check("ColorPicker trigger shows the color", (await js(`getComputedStyle(document.querySelector('[data-slot=color-picker-trigger] [data-slot=color-picker-value-swatch]')).backgroundColor`)) === "rgb(59, 130, 246)")
  await js(`(() => { const i = ${colorInput}; i.focus(); i.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); i.value = '#00ff00'; i.dispatchEvent(new Event('input', { bubbles: true })) })()`)
  await b.key("\uE007")
  await sleep(200)
  check("ColorPicker takes a typed hex", (await hex()) === "#00ff00", await hex())
  const form0 = await formValue()
  check("ColorPicker fills a form field", typeof form0 === "string" && form0.length > 0, form0)
  await js(`(() => { const d = document.createElement('div'); d.id = 'z40'; d.style.cssText = 'position:fixed;inset:0;z-index:40'; document.body.appendChild(d) })()`)
  await click("[data-slot=color-picker-trigger]")
  await sleep(400)
  check("ColorPicker opens", await isOpen("color-picker"))
  check("ColorPicker stacks above a z-40 header", await onTop("color-picker-content"))
  await js(`document.getElementById('z40').remove()`)
  await click("[data-slot=color-picker-swatch]")
  await sleep(200)
  check("ColorPicker swatches are painted, not just the checkerboard", await js(`[...document.querySelectorAll('[data-slot=color-picker-value-swatch],[data-slot=color-picker-swatch-color]')].every((e) => { const r = e.getBoundingClientRect(); return r.width >= 16 && r.height >= 16 })`))
  const eyeDropper = `document.querySelector('[data-slot=color-picker-eye-dropper]')`
  check("ColorPicker hides the eyedropper where the browser has none", await js(`!('EyeDropper' in window) && !${eyeDropper}`))
  check("ColorPicker picks a swatch", (await hex()) === "#ef4444", await hex())
  const alphaBefore = await formValue()
  await js(`document.querySelector('[data-slot=color-picker-slider][data-channel=alpha] [data-slot=color-picker-slider-thumb]')?.focus()`)
  for (let i = 0; i < 5; i++) await b.key("\uE012")
  await sleep(200)
  check("ColorPicker alpha slider changes the opacity", String(alphaBefore).endsWith(", 1)") && String(await formValue()).endsWith(", 0.95)"), await formValue())
  check("ColorPicker checkerboard stays clear of the swatch's rounded edge", await js(`[...document.querySelectorAll('[data-slot=color-picker-value-swatch],[data-slot=color-picker-swatch-color]')].every((sw) => { const g = sw.parentElement.querySelector('[data-slot=color-picker-checkerboard]'); if (!g) return false; const a = sw.getBoundingClientRect(), b = g.getBoundingClientRect(); return b.left - a.left >= 1 && a.right - b.right >= 1 && b.top - a.top >= 1 && a.bottom - b.bottom >= 1 })`))
  await js(`document.querySelector('[data-slot=color-picker-slider][data-channel=hue] [data-slot=color-picker-slider-thumb]')?.focus()`)
  await b.key("\uE014")
  await sleep(200)
  check("ColorPicker hue moves with the arrow keys", (await hex()) !== "#ef4444" && (await formValue()) !== form0, await hex())
  await b.escape()
  await sleep(300)
  const radios = () => js(`JSON.stringify([...document.querySelectorAll('[data-slot=radio-group-item]')].map((e) => e.dataset.state))`)
  const radio = (n: number) => `document.querySelectorAll('[data-slot=radio-group-item]')[${n}]`
  check("RadioGroup starts on its default", (await radios()) === '["checked","unchecked","unchecked"]', await radios())
  check("RadioGroup is labelled", await js(`(() => { const g = document.querySelector('[data-slot=radio-group]'); return g.getAttribute('role') === 'radiogroup' && document.getElementById(g.getAttribute('aria-labelledby'))?.textContent === 'Notify me about' })()`))
  await js(`${radio(1)}.click()`)
  await sleep(200)
  check("RadioGroup selects one item at a time", (await radios()) === '["unchecked","checked","unchecked"]', await radios())
  await js(`${radio(1)}.querySelector('input').focus()`)
  await b.key("\uE015")
  await sleep(200)
  check("RadioGroup moves with the arrow keys", (await radios()) === '["unchecked","unchecked","checked"]', await radios())
  check("RadioGroup shows a dot on the selected item only", await js(`[...document.querySelectorAll('[data-slot=radio-group-indicator]')].map((e) => getComputedStyle(e).visibility).join() === 'hidden,hidden,visible'`), await js(`[...document.querySelectorAll('[data-slot=radio-group-indicator]')].map((e) => getComputedStyle(e).visibility).join()`))
  const qr = (demo: string) => `document.querySelector('[data-demo=${demo}]')`
  const qrPath = (demo: string) => js(`${qr(demo)}.querySelector('path')?.getAttribute('d') ?? ''`)
  check("QrCode draws a pattern", (await qrPath("site")).length > 100)
  check("QrCode draws a different pattern per value", (await qrPath("site")) !== (await qrPath("other")))
  check("QrCode is an image named by its value", await js(`${qr("site")}.getAttribute('role') === 'img' && ${qr("site")}.getAttribute('aria-label') === 'https://example.com'`))
  check("QrCode fills its box", await js(`(() => { const r = ${qr("site")}.getBoundingClientRect(), f = ${qr("site")}.querySelector('svg').getBoundingClientRect(); return r.width === 128 && f.width > 100 && f.width <= 128 })()`))
  check("QrCodeOverlay sits in the middle", await js(`(() => { const r = ${qr("other")}.getBoundingClientRect(), o = ${qr("other")}.querySelector('[data-slot=qr-code-overlay]').getBoundingClientRect(); return Math.abs(r.x + r.width / 2 - (o.x + o.width / 2)) < 1 && Math.abs(r.y + r.height / 2 - (o.y + o.height / 2)) < 1 })()`))
  check("Avatar falls back to initials", await js(`(() => { const f = document.querySelector(${JSON.stringify(part("avatar", "fallback"))}); return !!f && !f.hidden && f.textContent.includes('AB') })()`))
  // Firefox has no EyeDropper API: stub one and reload to test the browsers that do.
  await b.preload(`() => { window.EyeDropper = class { open() { return Promise.resolve({ sRGBHex: "#123456" }) } } }`)
  await b.go(home)
  await sleep(800)
  await click("[data-slot=color-picker-trigger]")
  await sleep(400)
  check("ColorPicker shows the eyedropper where the browser has one", await js(`!!${eyeDropper}`))
  await js(`${eyeDropper}?.click()`)
  await sleep(300)
  check("ColorPicker eyedropper sets the picked color", (await hex()) === "#123456", await hex())
  await b.escape()
  await sleep(300)
  await js(`document.documentElement.classList.add('dark')`)
  await sleep(200)
  check("Dark mode switches the theme", (await js(`getComputedStyle(document.documentElement).getPropertyValue('--background').trim()`)) !== bg)
  check("QrCode stays dark on light in dark mode", await js(`(() => { const s = getComputedStyle(${qr("site")}), p = getComputedStyle(${qr("site")}.querySelector('path')); return s.backgroundColor === 'rgb(255, 255, 255)' && p.fill === 'rgb(0, 0, 0)' })()`))
  await b.go(home + "?sidebar")
  await sleep(800)
  const sidebar = `document.querySelector('[data-slot=sidebar]')`
  const width = (slot: string) => js(`document.querySelector('[data-slot=${slot}]')?.getBoundingClientRect().width`)
  const insetX = () => js(`document.querySelector('[data-slot=sidebar-inset]').getBoundingClientRect().x`)
  const tipOpen = (name: string) => js(`[...document.querySelectorAll('[data-slot=tooltip-content]')].some((e) => e.dataset.state === 'open' && e.textContent.includes(${JSON.stringify(name)}))`)
  const hover = (name: string) => js(`(() => { const t = [...document.querySelectorAll('[data-slot=sidebar-menu-button]')].find((e) => e.textContent.trim() === ${JSON.stringify(name)}); t.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse' })); t.dispatchEvent(new FocusEvent('focusin', { bubbles: true })) })()`)
  const ctrlB = () => js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', ctrlKey: true, bubbles: true }))`)
  check("Sidebar starts expanded", (await js(`${sidebar}.dataset.state`)) === "expanded" && (await width("sidebar-container")) === 256, await width("sidebar-container"))
  check("Sidebar pushes the page over", (await insetX()) === 256, await insetX())
  check("SidebarMenuButton marks the active item", await js(`[...document.querySelectorAll('[data-slot=sidebar-menu-button]')].map((e) => e.dataset.active ?? '').join() === 'true,'`))
  await hover("Inbox")
  await sleep(300)
  check("SidebarMenuButton hides its tooltip while expanded", !(await tipOpen("Inbox")))
  await click("[data-slot=sidebar-trigger]")
  await sleep(400)
  check("SidebarTrigger collapses to icons", (await js(`${sidebar}.dataset.collapsible`)) === "icon" && (await width("sidebar-container")) === 48, await width("sidebar-container"))
  check("Sidebar collapsed gives the page its room back", (await insetX()) === 48, await insetX())
  await hover("Home")
  await sleep(300)
  check("SidebarMenuButton shows its tooltip while collapsed", await tipOpen("Home"))
  await ctrlB()
  await sleep(400)
  check("Sidebar toggles with Ctrl+B", (await js(`${sidebar}.dataset.state`)) === "expanded")
  await b.viewport(500, 800)
  await sleep(400)
  const mobileSheet = `document.querySelector('[data-slot=sidebar][data-mobile=true]')`
  check("Sidebar hides on a small screen", !(await js(`!!document.querySelector('[data-slot=sidebar-container]')`)) && (await js(`${mobileSheet}?.dataset.state`)) !== "open")
  await click("[data-slot=sidebar-trigger]")
  await sleep(700)
  check("Sidebar opens as a sheet on a small screen", await js(`${mobileSheet}?.dataset.state === 'open' && ${mobileSheet}.textContent.includes('Inbox')`))
  await b.escape()
  await sleep(500)
  check("Sidebar sheet closes on Escape", (await js(`${mobileSheet}?.dataset.state`)) !== "open")
  await b.viewport(1280, 1000)
  check("No console errors", b.errors.length === 0, b.errors.slice(0, 3).join(" | "))

  if (screenshot) await b.screenshot(screenshot)
  b.close()
} catch (e) {
  fail++
  console.log(`✖ ${e instanceof Error ? e.message : String(e)}`)
} finally {
  cleanup()
}

console.log(fail ? `\n${fail} browser check(s) failed (${pass} passed)` : `\nAll ${pass} browser checks passed`)
process.exit(fail ? 1 : 0)
