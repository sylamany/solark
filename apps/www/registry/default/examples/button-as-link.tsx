import { Button } from "@/registry/default/ui/button"

export default function ButtonAsLink() {
  return (
    <Button asChild={(props) => <a href="#/docs/installation" {...props()} />} variant="outline">
      Read the installation guide
    </Button>
  )
}
