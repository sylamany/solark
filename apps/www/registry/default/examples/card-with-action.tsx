import { MoreHorizontalIcon } from "@lucide/solid"

import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardWithAction() {
  return (
    <Card class="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Website redesign</CardTitle>
        <CardDescription>Updated 2 hours ago</CardDescription>
        <CardAction>
          <Button size="icon" variant="ghost" aria-label="More options">
            <MoreHorizontalIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent class="flex flex-col gap-3 text-sm">
        <p class="text-muted-foreground">
          New landing page, pricing table and docs layout for the spring launch.
        </p>
        <div class="flex gap-2">
          <Badge variant="secondary">Design</Badge>
          <Badge variant="outline">In progress</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
