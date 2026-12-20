import { createSignal } from "solid-js"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function TabsControlled() {
  const [value, setValue] = createSignal<string | null>("overview")
  return (
    <div class="flex w-full max-w-sm flex-col gap-3">
      <Tabs value={value()} onValueChange={(details) => setValue(details.value)}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" class="text-muted-foreground rounded-md border p-4 text-sm">
          A summary of this week's activity.
        </TabsContent>
        <TabsContent value="analytics" class="text-muted-foreground rounded-md border p-4 text-sm">
          Traffic and conversion charts.
        </TabsContent>
        <TabsContent value="reports" class="text-muted-foreground rounded-md border p-4 text-sm">
          Download monthly reports.
        </TabsContent>
      </Tabs>
      <p class="text-muted-foreground text-sm">
        Selected: <span class="text-foreground font-medium">{value()}</span>
      </p>
    </div>
  )
}
