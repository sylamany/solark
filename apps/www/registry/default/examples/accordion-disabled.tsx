import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion"

export default function AccordionDisabled() {
  return (
    <Accordion collapsible class="w-full max-w-md">
      <AccordionItem value="free">
        <AccordionTrigger>Free plan</AccordionTrigger>
        <AccordionContent>Up to 3 projects and 1 GB of storage.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="pro">
        <AccordionTrigger>Pro plan</AccordionTrigger>
        <AccordionContent>Unlimited projects and 100 GB of storage.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="enterprise" disabled>
        <AccordionTrigger>Enterprise plan (coming soon)</AccordionTrigger>
        <AccordionContent>SSO, audit logs and a dedicated support team.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
