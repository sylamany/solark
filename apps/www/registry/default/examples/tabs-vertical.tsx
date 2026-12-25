import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

export default function TabsVertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical" class="w-full max-w-md flex-row gap-4">
      <TabsList class="h-auto flex-col items-stretch">
        <TabsTrigger value="general" class="justify-start px-3 py-1.5">
          General
        </TabsTrigger>
        <TabsTrigger value="billing" class="justify-start px-3 py-1.5">
          Billing
        </TabsTrigger>
        <TabsTrigger value="team" class="justify-start px-3 py-1.5">
          Team
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general" class="text-muted-foreground rounded-md border p-4 text-sm">
        Workspace name, language and time zone.
      </TabsContent>
      <TabsContent value="billing" class="text-muted-foreground rounded-md border p-4 text-sm">
        Plan, invoices and payment method.
      </TabsContent>
      <TabsContent value="team" class="text-muted-foreground rounded-md border p-4 text-sm">
        Invite members and manage roles.
      </TabsContent>
    </Tabs>
  )
}
