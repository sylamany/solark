import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="free" class="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="free">Free</TabsTrigger>
        <TabsTrigger value="pro">Pro</TabsTrigger>
        <TabsTrigger value="enterprise" disabled>
          Enterprise
        </TabsTrigger>
      </TabsList>
      <TabsContent value="free" class="text-muted-foreground rounded-md border p-4 text-sm">
        Up to 3 projects and community support.
      </TabsContent>
      <TabsContent value="pro" class="text-muted-foreground rounded-md border p-4 text-sm">
        Unlimited projects and priority support.
      </TabsContent>
      <TabsContent value="enterprise" class="text-muted-foreground rounded-md border p-4 text-sm">
        Contact sales.
      </TabsContent>
    </Tabs>
  )
}
