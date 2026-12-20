import { Button } from "@/registry/default/ui/button"
import { toaster } from "@/registry/default/ui/toast"

// <Toaster /> is rendered once elsewhere in the app (see the main demo); these buttons only call toaster.
export default function ToastPersistent() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toaster.create({
            title: "Cookies",
            description: "We use cookies to improve your experience.",
            duration: Infinity,
            action: { label: "Accept", onClick: () => {} },
          })
        }
      >
        Show persistent toast
      </Button>
      <Button variant="ghost" onClick={() => toaster.dismiss()}>
        Dismiss all
      </Button>
    </div>
  )
}
