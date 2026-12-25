import { createSignal } from "solid-js"

import { Button } from "@/registry/default/ui/button"
import { Progress } from "@/registry/default/ui/progress"

export default function ProgressSteps() {
  const [step, setStep] = createSignal(1)
  return (
    <div class="w-full max-w-sm space-y-3">
      <p class="text-sm font-medium">
        Step {step()} of 5
      </p>
      {/* max is 5, so value counts steps instead of percent. */}
      <Progress min={0} max={5} value={step()} />
      <div class="flex justify-between">
        <Button variant="outline" size="sm" disabled={step() <= 1} onClick={() => setStep((s) => s - 1)}>
          Back
        </Button>
        <Button size="sm" disabled={step() >= 5} onClick={() => setStep((s) => s + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}
