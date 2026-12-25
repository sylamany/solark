import { Button } from "@/registry/default/ui/button"
import { toaster } from "@/registry/default/ui/toast"

const saveSettings = () =>
  new Promise<string>((resolve, reject) =>
    setTimeout(() => (Math.random() > 0.3 ? resolve("Settings") : reject(new Error("Network error"))), 1500)
  )

// <Toaster /> is rendered once elsewhere in the app (see the main demo); this button only calls toaster.
export default function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toaster.promise(saveSettings, {
          loading: { title: "Saving…", description: "Hang tight." },
          success: (name) => ({ title: `${name} saved`, description: "Everything is up to date." }),
          error: { title: "Could not save", description: "Please try again." },
        })
      }
    >
      Save settings
    </Button>
  )
}
