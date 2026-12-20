import { For } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

const notifications = [
  { title: "Your call has been confirmed.", time: "1 hour ago" },
  { title: "You have a new message.", time: "1 hour ago" },
  { title: "Your subscription is expiring soon.", time: "2 hours ago" },
]

export default function CardWithBorders() {
  return (
    <Card class="w-full max-w-sm">
      <CardHeader class="border-b">
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <For each={notifications}>
          {(item) => (
            <div class="flex items-start gap-3">
              <span class="bg-primary mt-1.5 size-2 shrink-0 rounded-full" />
              <div class="grid gap-1">
                <p class="text-sm leading-none font-medium">{item.title}</p>
                <p class="text-muted-foreground text-sm">{item.time}</p>
              </div>
            </div>
          )}
        </For>
      </CardContent>
      <CardFooter class="border-t">
        <Button class="w-full">Mark all as read</Button>
      </CardFooter>
    </Card>
  )
}
