import { Button } from "@/registry/default/ui/button"
import { toaster } from "@/registry/default/ui/toast"

// <Toaster /> is rendered once elsewhere in the app (see the main demo); these buttons only call toaster.
export default function ToastTypes() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        onClick={() => toaster.success({ title: "Saved", description: "Your changes were saved." })}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toaster.info({ title: "Heads up", description: "A new version is available." })}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() => toaster.warning({ title: "Storage almost full", description: "You have used 90% of your quota." })}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toaster.error({ title: "Upload failed", description: "The file is larger than 10 MB." })}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() => toaster.loading({ title: "Uploading…", description: "report.pdf", duration: 3000 })}
      >
        Loading
      </Button>
    </div>
  )
}
