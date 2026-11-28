import { For } from "solid-js"

import { cn } from "@/registry/default/lib/utils"
import { Button } from "@/registry/default/ui/button"
import { CodeBlock } from "../components/code-block"
import { InstallTabs } from "../components/install-tabs"
import { href } from "../lib/router"
import { baseColor, baseColors, mode, setBaseColor, themeSwatch } from "../lib/theme"
import { Code, H2, H3, P, PageHeader, Step, Steps } from "./prose"

export function IntroductionPage() {
  return (
    <div>
      <PageHeader
        title="Introduction"
        description="Components you copy into your SolidJS app, built on Ark UI and Tailwind CSS."
      />
      <P class="mt-8">
        solark is not a component library you install and then work around. It is a set of
        components and a command-line tool that copies their source into your project. You own
        the code: change the markup, the classes and the behaviour however you like.
      </P>
      <P>
        It follows the shape of shadcn/ui on purpose — the same registry format, the same{" "}
        <Code>components.json</Code>, the same folder layout — so a React component from there
        can be ported to Solid one file at a time. Under the hood the accessible behaviour comes
        from <a class="underline" href="https://ark-ui.com" target="_blank" rel="noreferrer">Ark UI</a>{" "}
        instead of Radix.
      </P>
      <H2>Principles</H2>
      <ul class="mt-4 ml-6 list-disc space-y-2 [&>li]:leading-7">
        <li><b>Open code.</b> Every component is a file in your project.</li>
        <li><b>Accessible by default.</b> Focus, keyboard and ARIA come from Ark UI's state machines.</li>
        <li><b>Solid first.</b> <Code>class</Code>, <Code>splitProps</Code>, signals — no React shims.</li>
        <li><b>Bun first.</b> The CLI runs on bun and installs with your project's package manager.</li>
        <li><b>Themeable.</b> Colours are CSS variables; pick a base colour or write your own.</li>
      </ul>
      <div class="mt-8 flex gap-2">
        <Button onClick={() => (location.hash = "/docs/installation")}>Installation</Button>
        <Button variant="outline" onClick={() => (location.hash = "/docs/components/button")}>
          Components
        </Button>
      </div>
    </div>
  )
}

export function InstallationPage() {
  return (
    <div>
      <PageHeader title="Installation" description="Set up a Vite + SolidJS project with bun and add your first component." />
      <Steps>
        <Step title="Create a project">
          <P>
            A Vite + Solid 1.9 project with Tailwind CSS v4 already set up. Pick the default answers
            to its questions:
          </P>
          <InstallTabs run="create-solid@latest my-app --vanilla --template with-tailwindcss --ts" />
          <CodeBlock code={"cd my-app\nbun install"} class="mt-3" />
          <P class="text-muted-foreground text-sm">
            Don't use <Code>create vite --template solid-ts</Code> for now: it creates a Solid 2
            project, which solark doesn't support yet (see the note at the end).
          </P>
        </Step>
        <Step title="Tailwind CSS (own project only)">
          <P>
            The template above already includes Tailwind. For a project of your own, add it and put
            this line at the top of your global CSS file:
          </P>
          <CodeBlock code={"bun add tailwindcss @tailwindcss/vite"} />
          <CodeBlock code={'@import "tailwindcss";'} title="src/index.css" class="mt-3" />
          <P>and add <Code>tailwindcss()</Code> to the plugins in <Code>vite.config.ts</Code>.</P>
        </Step>
        <Step title="Add an import alias">
          <P>Add a path alias to <Code>tsconfig.json</Code> (and <Code>tsconfig.app.json</Code> if you have one):</P>
          <CodeBlock
            title="tsconfig.json"
            code={'{\n  "compilerOptions": {\n    "paths": { "~/*": ["./src/*"] }\n  }\n}'}
          />
          <P>
            And the same alias in <Code>vite.config.ts</Code>. It uses Node's <Code>path</Code>, so add
            Node's types if your project doesn't have them:
          </P>
          <CodeBlock code={"bun add -d @types/node"} />
          <CodeBlock
            title="vite.config.ts"
            code={`import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import solid from "vite-plugin-solid"

export default defineConfig({
  plugins: [solid(), tailwindcss()],
  resolve: { alias: { "~": path.resolve(import.meta.dirname, "./src") } },
})`}
          />
        </Step>
        <Step title="Run the CLI">
          <InstallTabs command="init" />
          <P>This writes <Code>components.json</Code>, the theme variables, and the <Code>cn()</Code> helper.</P>
        </Step>
        <Step title="Add components">
          <InstallTabs command="add button" />
          <CodeBlock
            title="src/App.tsx"
            code={`import { Button } from "~/components/ui/button"

export default function App() {
  return <Button>Click me</Button>
}`}
          />
        </Step>
      </Steps>
      <P class="mt-10 text-muted-foreground text-sm">
        Supported: SolidJS 1.7 or newer 1.x (tested on 1.7, 1.8 and 1.9) with Tailwind CSS v4. Solid 2 isn't supported
        yet: the Solid 2 version of Ark UI (v6) hasn't been published. solark will move to Solid 2
        once it is.
      </P>
    </div>
  )
}

export function ThemingPage() {
  const tokens = ["background", "foreground", "primary", "secondary", "muted", "accent", "destructive", "border"]
  return (
    <div>
      <PageHeader title="Theming" description="Colours are CSS variables, so a theme is a list of values." />
      <P class="mt-8">
        <Code>solark init</Code> adds a <Code>:root</Code> and a <Code>.dark</Code> block to your CSS
        and maps them into Tailwind with <Code>@theme inline</Code>, so <Code>bg-primary</Code> and{" "}
        <Code>text-muted-foreground</Code> follow the theme. Pick a base colour with{" "}
        <Code>--base-color</Code> or try one here.
      </P>
      <H2>Base colors</H2>
      <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <For each={baseColors}>
          {(c) => (
            <button
              type="button"
              onClick={() => setBaseColor(c)}
              class={cn(
                "hover:bg-accent/50 rounded-xl border p-4 text-left transition-colors",
                baseColor() === c && "ring-primary ring-2"
              )}
            >
              <div class="mb-3 flex items-center justify-between">
                <span class="font-medium capitalize">{c}</span>
                <span class="text-muted-foreground font-mono text-xs">--base-color {c}</span>
              </div>
              <div class="flex gap-1.5">
                <For each={tokens}>
                  {(t) => (
                    <span
                      title={t}
                      class="h-8 flex-1 rounded-md border"
                      style={{ background: themeSwatch(c, t, mode()) }}
                    />
                  )}
                </For>
              </div>
            </button>
          )}
        </For>
      </div>
      <H2>Variables</H2>
      <CodeBlock
        class="mt-4"
        code={`:root {
  --radius: 0.625rem;
  --background: oklch(0.972 0 0);
  --foreground: oklch(0.235 0 0);
  --primary: oklch(0.255 0 0);
  --primary-foreground: oklch(0.975 0 0);
  /* … */
}

.dark {
  --background: oklch(0.205 0 0);
  --foreground: oklch(0.925 0 0);
  /* … */
}`}
      />
    </div>
  )
}

const COMMANDS = [
  { cmd: "init [components...]", example: "init", what: "Set up components.json, theme variables, the cn() helper and base packages.", opts: "--yes, --defaults, --base-color <color>, --css <path>, --registry <source>, --no-install, --force" },
  { cmd: "add [components...]", example: "add button", what: "Add components and everything they depend on.", opts: "--all, --overwrite, --path <dir>, --dry-run, --no-install, --registry <source>" },
  { cmd: "list", example: "list", what: "List the registry; ● marks what's installed in this project.", opts: "--type <ui|lib|theme|example>, --json" },
  { cmd: "view <items...>", example: "view button", what: "Print registry items as JSON before adding them.", opts: "--registry <source>" },
  { cmd: "diff [component]", example: "diff", what: "Compare your copies with the registry.", opts: "--registry <source>" },
  { cmd: "build [registry.json]", example: "build", what: "Build your own registry into installable item files.", opts: "--output <dir>, --style <name>" },
]

export function CliPage() {
  return (
    <div>
      <PageHeader title="CLI" description="Use the solark CLI to add components to your project." />
      <For each={COMMANDS}>
        {(c) => (
          <section>
            <H2>{c.cmd.split(" ")[0]}</H2>
            <P>{c.what}</P>
            <InstallTabs command={c.example} />
            <P class="text-muted-foreground text-sm">Options: <span class="font-mono">{c.opts}</span></P>
          </section>
        )}
      </For>
      <H2>Registry source</H2>
      <P>
        By default the CLI installs from the registry it ships with. Point it elsewhere with{" "}
        <Code>--registry &lt;folder|url&gt;</Code>, the <Code>SOLARK_REGISTRY</Code> variable, or a{" "}
        <Code>"registry"</Code> field in <Code>components.json</Code>. This site also serves the
        registry under <Code>/r/</Code>.
      </P>
    </div>
  )
}

const MAP = [
  ["@radix-ui/react-dialog", "@ark-ui/solid/dialog"],
  ["Dialog.Overlay", "Dialog.Backdrop"],
  ["Dialog.Portal", "Portal from solid-js/web"],
  ["Dialog.Close", "Dialog.CloseTrigger"],
  ["Popover.Content (positioned)", "Popover.Positioner > Popover.Content"],
  ["Accordion.Trigger / Content", "Accordion.ItemTrigger / ItemContent"],
  ["className", "class"],
  ["({ className, ...props })", "splitProps(props, [\"class\"])"],
  ["asChild (boolean)", "asChild={(p) => <a {...p()} />}"],
  ["data-[state=active]", "data-selected"],
  ["data-[side=bottom]", "data-[placement^=bottom]"],
  ["--radix-accordion-content-height", "--height"],
]

export function PortingPage() {
  return (
    <div>
      <PageHeader title="Porting from shadcn" description="Bring a React component over to Solid and Ark UI, one file at a time." />
      <P class="mt-8">
        The registry, the <Code>components.json</Code> fields and the folder layout match shadcn,
        so porting is mostly a mechanical swap. Put the file in{" "}
        <Code>apps/www/registry/default/ui</Code>, add it to <Code>registry/registry-ui.ts</Code>,
        write a demo in <Code>registry/default/examples</Code>, then run <Code>bun run build</Code>.
      </P>
      <H3>Common swaps</H3>
      <div class="mt-4 overflow-hidden rounded-lg border">
        <table class="w-full text-sm">
          <thead class="bg-muted/50">
            <tr>
              <th class="px-4 py-2 text-left font-medium">React + Radix</th>
              <th class="px-4 py-2 text-left font-medium">Solid + Ark UI</th>
            </tr>
          </thead>
          <tbody>
            <For each={MAP}>
              {([a, b]) => (
                <tr class="border-t">
                  <td class="px-4 py-2 font-mono text-xs">{a}</td>
                  <td class="px-4 py-2 font-mono text-xs">{b}</td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
      <P>
        See the <a class="underline" href={href("/docs/components/dialog")}>Dialog</a> source for a
        complete example.
      </P>
    </div>
  )
}
