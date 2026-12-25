import { Progress } from "@/registry/default/ui/progress"

export default function ProgressColors() {
  return (
    // Restyle the track and indicator from the root through their data-slot attributes.
    <div class="w-full max-w-sm space-y-4">
      <Progress
        value={30}
        class="[&_[data-slot=progress-indicator]]:bg-emerald-500 [&_[data-slot=progress-track]]:bg-emerald-500/20"
      />
      <Progress
        value={60}
        class="[&_[data-slot=progress-indicator]]:bg-amber-500 [&_[data-slot=progress-track]]:bg-amber-500/20"
      />
      <Progress
        value={90}
        class="[&_[data-slot=progress-indicator]]:bg-destructive [&_[data-slot=progress-track]]:bg-destructive/20 [&_[data-slot=progress-track]]:h-3"
      />
    </div>
  )
}
