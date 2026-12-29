import { createMemo, Match, Show, Switch } from "solid-js"

import { SidebarProvider } from "@/registry/default/ui/sidebar"
import { DocsSidebar, MobileSidebar } from "./components/sidebar"
import { SiteHeader } from "./components/site-header"
import { findDoc } from "./lib/docs"
import { path } from "./lib/router"
import { ComponentPage } from "./pages/component-page"
import {
  CliPage,
  InstallationPage,
  IntroductionPage,
  PortingPage,
  ThemingPage,
} from "./pages/docs-pages"
import { HomePage } from "./pages/home"

function NotFound() {
  return (
    <div class="py-24 text-center">
      <h1 class="text-2xl font-semibold">Page not found</h1>
      <a href="#/" class="text-muted-foreground mt-2 inline-block underline">Back home</a>
    </div>
  )
}

function Footer(props: { class?: string }) {
  return (
    <footer class={`bg-background text-muted-foreground relative z-10 border-t py-6 text-center text-sm ${props.class ?? ""}`}>
      solark — open components for SolidJS, built on Ark UI.
    </footer>
  )
}

export default function App() {
  const componentName = createMemo(() => path().match(/^\/docs\/components\/([\w-]+)/)?.[1])
  const isDocs = () => path().startsWith("/docs")

  return (
    // One provider for the whole site: the header's SidebarTrigger opens the mobile sheet.
    <SidebarProvider class="bg-background block min-h-screen">
      <MobileSidebar />
      <SiteHeader />
      <Show when={isDocs()} fallback={path() === "/" ? <HomePage /> : <NotFound />}>
        <div class="mx-auto flex max-w-screen-2xl gap-10 px-4 md:px-8">
          <DocsSidebar />
          <div class="flex min-h-[calc(100vh-3.5rem-1px)] min-w-0 flex-1 flex-col">
            <main class="py-8 lg:py-10">
              <div class={componentName() ? "mx-auto max-w-3xl xl:max-w-[62rem]" : "mx-auto max-w-3xl"}>
                <Switch fallback={<NotFound />}>
                  <Match when={path() === "/docs"}><IntroductionPage /></Match>
                  <Match when={path() === "/docs/installation"}><InstallationPage /></Match>
                  <Match when={path() === "/docs/theming"}><ThemingPage /></Match>
                  <Match when={path() === "/docs/cli"}><CliPage /></Match>
                  <Match when={path() === "/docs/porting"}><PortingPage /></Match>
                  <Match when={findDoc(componentName() ?? "")} keyed>
                    {(doc) => <ComponentPage doc={doc} />}
                  </Match>
                </Switch>
              </div>
            </main>
            {/* Docs pages: the footer spans the content column only, so it never runs under
                the fixed sidebar. */}
            <Footer class="mt-auto" />
          </div>
        </div>
      </Show>
      <Show when={!isDocs()}>
        <Footer />
      </Show>
    </SidebarProvider>
  )
}
