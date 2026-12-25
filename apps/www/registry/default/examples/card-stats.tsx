import { TrendingDownIcon, TrendingUpIcon } from "@lucide/solid"

import { Badge } from "@/registry/default/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"

export default function CardStats() {
  return (
    <div class="grid w-full max-w-lg gap-4 sm:grid-cols-2">
      <Card class="gap-4">
        <CardHeader>
          <CardDescription>Revenue</CardDescription>
          <CardTitle class="text-2xl tabular-nums">$12,480</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon /> +12%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter class="text-muted-foreground text-sm">Compared to last month</CardFooter>
      </Card>
      <Card class="gap-4">
        <CardHeader>
          <CardDescription>Churn</CardDescription>
          <CardTitle class="text-2xl tabular-nums">2.4%</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingDownIcon /> -0.3%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter class="text-muted-foreground text-sm">Compared to last month</CardFooter>
      </Card>
    </div>
  )
}
