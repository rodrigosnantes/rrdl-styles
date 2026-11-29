import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

type AccordionProps = Omit<
  React.ComponentProps<typeof AccordionPrimitive.Root>,
  "type" | "value" | "defaultValue" | "onValueChange"
> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

/** `type="multiple"`: vários itens abertos ao mesmo tempo. Referência: `.acc` */
function AccordionImpl({ className, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      type="multiple"
      className={cn("overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    />
  )
}

function AccordionItemImpl({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-t border-border first:border-t-0", className)}
      {...props}
    />
  )
}

interface AccordionTriggerProps extends React.ComponentProps<typeof AccordionPrimitive.Trigger> {
  /** Subtítulo 13/400 abaixo do título. */
  subtitle?: React.ReactNode
}

/** Referência: `.acc-btn`, `.sub`, `.chev2` */
function AccordionTriggerImpl({ className, subtitle, children, ...props }: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="m-0 flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/acc flex min-h-[60px] w-full flex-1 cursor-pointer items-center gap-3 border-0 bg-transparent px-5 py-2.5 text-left",
          "text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-surface-2",
          "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className
        )}
        {...props}
      >
        <span className="min-w-0">
          <span className="block">{children}</span>
          {subtitle != null ? (
            <span className="block text-[13px] font-normal text-muted-foreground">{subtitle}</span>
          ) : null}
        </span>
        <ChevronDown
          aria-hidden="true"
          size={18}
          strokeWidth={2}
          className="ml-auto shrink-0 text-icon transition-transform duration-150 group-data-[state=open]/acc:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** Referência: `.acc-panel` */
function AccordionContentImpl({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("px-5 pb-5 text-foreground-2", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Accordion = withRef(AccordionImpl, "Accordion")
const AccordionItem = withRef(AccordionItemImpl, "AccordionItem")
const AccordionTrigger = withRef(AccordionTriggerImpl, "AccordionTrigger")
const AccordionContent = withRef(AccordionContentImpl, "AccordionContent")

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
export type { AccordionProps, AccordionTriggerProps }
