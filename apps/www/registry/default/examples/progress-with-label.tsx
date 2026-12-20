import { Progress } from "@/registry/default/ui/progress"

export default function ProgressWithLabel() {
  return (
    <div class="w-full max-w-sm space-y-2">
      <div class="flex justify-between text-sm">
        <span id="storage-label" class="font-medium">Storage</span>
        <span class="text-muted-foreground tabular-nums">7.2 GB of 10 GB</span>
      </div>
      <Progress value={72} aria-labelledby="storage-label" />
    </div>
  )
}
