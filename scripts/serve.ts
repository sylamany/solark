/**
 * Open the solark docs site: serves dist/ (made by `bun run build`) on 127.0.0.1 and opens your
 * browser. The UI is the website; this only serves it.
 *
 *   bun run start                          serve and open the browser (Ctrl+C to stop)
 *   bun run start -- --port 4321           pick the port
 *   bun run start -- --no-open             serve without opening a browser
 *   bun run start -- --screenshot out.png  picture of the home page from a hidden (headless)
 *                                          Firefox or Chromium, then exit
 */
import { spawn, spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs"
import { createServer } from "node:http"
import type { AddressInfo } from "node:net"
import { tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

/**
 * The project folder: next to this script when run with `bun scripts/serve.ts`, or next to the
 * program when compiled with `bun build --compile` (then the script lives in bun's virtual fs).
 */
function findRoot(): string {
  const candidates = [
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
    path.dirname(process.execPath),
    path.resolve(path.dirname(process.execPath), ".."),
    process.cwd(),
  ]
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "apps/www")) && existsSync(path.join(dir, "package.json"))) return dir
  }
  return candidates[0]!
}

const root = findRoot()
const dist = path.join(root, "dist")

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
}

function arg(flag: string) {
  const i = process.argv.indexOf(flag)
  return i > 0 ? process.argv[i + 1] : undefined
}

function which(names: string[]): string | undefined {
  for (const name of names) {
    const res = spawnSync(process.platform === "win32" ? "where" : "which", [name], { encoding: "utf8" })
    const found = res.status === 0 ? res.stdout.split(/\r?\n/)[0]?.trim() : ""
    if (found) return found
  }
  return undefined
}

function ensureBuilt() {
  if (existsSync(path.join(dist, "index.html"))) return
  console.log("Building the site with bun…")
  for (const args of [["install"], ["run", "build"]]) {
    const res = spawnSync("bun", args, { cwd: root, stdio: "inherit" })
    if (res.status !== 0) throw new Error(`bun ${args.join(" ")} failed`)
  }
}

function serve(port: number): Promise<{ url: string; close: () => void }> {
  const server = createServer((req, res) => {
    const raw = decodeURIComponent((req.url ?? "/").split(/[?#]/)[0] ?? "/")
    let file = path.join(dist, raw === "/" ? "index.html" : raw)
    if (!file.startsWith(dist)) {
      res.writeHead(403).end()
      return
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, "index.html")
    if (!existsSync(file)) {
      res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found")
      return
    }
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
    })
    res.end(readFileSync(file))
  })
  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      const { port: p } = server.address() as AddressInfo
      resolve({ url: `http://127.0.0.1:${p}/`, close: () => server.close() })
    })
  })
}

/** Take the picture with a hidden (headless) browser: nothing appears on screen. */
async function screenshot(url: string, out: string) {
  mkdirSync(path.dirname(out), { recursive: true })
  rmSync(out, { force: true })
  const profile = mkdtempSync(path.join(tmpdir(), "solark-shot-"))
  const [w, h] = [1280, 800]
  const firefox = which(["firefox"])
  const chromium = firefox
    ? undefined
    : which(["chromium", "chromium-browser", "google-chrome", "google-chrome-stable", "microsoft-edge"])
  let cmd: string
  let args: string[]
  if (firefox) {
    cmd = firefox
    args = ["--headless", "--no-remote", "--profile", profile, "--window-size", `${w},${h}`, "--screenshot", out, url]
  } else if (chromium) {
    cmd = chromium
    args = [
      "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars",
      `--user-data-dir=${profile}`, `--window-size=${w},${h}`, "--virtual-time-budget=6000",
      `--screenshot=${out}`, url,
    ]
  } else {
    throw new Error("No Firefox or Chromium-based browser found to take the picture.")
  }
  await new Promise<void>((resolve) => {
    const child = spawn(cmd, args, { stdio: "ignore" })
    const timer = setTimeout(() => child.kill(), 90_000)
    child.on("exit", () => {
      clearTimeout(timer)
      resolve()
    })
    child.on("error", () => resolve())
  })
  rmSync(profile, { recursive: true, force: true })
  if (!existsSync(out) || statSync(out).size === 0) {
    throw new Error(`The browser didn't save a picture to ${out}.`)
  }
}

function openBrowser(url: string) {
  const [cmd, args] =
    process.platform === "win32"
      ? ["cmd", ["/C", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]]
  spawn(cmd, args as string[], { stdio: "ignore", detached: true }).on("error", () =>
    console.log(`Open ${url} in your browser.`)
  )
}

async function main() {
  ensureBuilt()
  const { url, close } = await serve(Number(arg("--port") ?? 0))
  const shot = arg("--screenshot")
  if (shot) {
    const out = path.resolve(process.cwd(), shot)
    try {
      await screenshot(url, out)
      console.log(`Saved ${out}`)
    } finally {
      close()
    }
    process.exit(0)
  }
  console.log(`solark docs running at ${url}  (Ctrl+C to stop)`)
  if (!process.argv.includes("--no-open")) openBrowser(url)
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
