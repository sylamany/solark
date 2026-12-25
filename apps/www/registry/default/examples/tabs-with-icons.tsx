import { CodeIcon, EyeIcon, SettingsIcon } from "@lucide/solid"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function TabsWithIcons() {
  return (
    <Tabs defaultValue="preview" class="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="preview">
          <EyeIcon /> Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon /> Code
        </TabsTrigger>
        <TabsTrigger value="settings">
          <SettingsIcon /> Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview" class="text-muted-foreground rounded-md border p-4 text-sm">
        The rendered component.
      </TabsContent>
      <TabsContent value="code" class="text-muted-foreground rounded-md border p-4 text-sm">
        The component source.
      </TabsContent>
      <TabsContent value="settings" class="text-muted-foreground rounded-md border p-4 text-sm">
        Options for this preview.
      </TabsContent>
    </Tabs>
  )
}
