import { Button } from "@/registry/default/ui/button"
import { Toaster, toaster } from "@/registry/default/ui/toast"

export default function ToastDemo() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toaster.create({
            title: "Event created",
            description: "Sunday, December 13 at 9:00 AM",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        Show toast
      </Button>
      <Toaster />
    </>
  )
}
