import { createSignal } from "solid-js"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion"
import { Button } from "@/registry/default/ui/button"

export default function AccordionControlled() {
  const [value, setValue] = createSignal<string[]>(["account"])
  return (
    <div class="flex w-full max-w-md flex-col gap-4">
      <div class="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue(["account"])}>
          Account
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue(["billing"])}>
          Billing
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue([])}>
          Close all
        </Button>
      </div>
      <Accordion collapsible value={value()} onValueChange={(details) => setValue(details.value)}>
        <AccordionItem value="account">
          <AccordionTrigger>Account</AccordionTrigger>
          <AccordionContent>Update your name, email and password.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="billing">
          <AccordionTrigger>Billing</AccordionTrigger>
          <AccordionContent>Manage your plan, invoices and payment methods.</AccordionContent>
        </AccordionItem>
      </Accordion>
      <p class="text-muted-foreground text-sm">Open: {value().join(", ") || "none"}</p>
    </div>
  )
}
