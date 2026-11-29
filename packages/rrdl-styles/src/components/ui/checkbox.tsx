import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { Check, Minus } from "lucide-react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Classes comuns de `.ck` / `.rd`. */
const choiceBaseClasses = cn(
  "peer mt-px grid size-[18px] shrink-0 cursor-pointer place-content-center border-[1.5px] border-border-strong bg-card",
  "transition-[background-color,border-color,box-shadow] duration-100 hover:border-primary",
  "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
  "aria-invalid:border-destructive",
  "disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-border-strong"
)

/** Referência: `.ck`, `.ck.ind`, `.ck.err`. Aceita `checked="indeterminate"`. */
function CheckboxImpl({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        choiceBaseClasses,
        "rounded-[5px]",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="group/ck flex items-center justify-center text-primary-foreground">
        <Check aria-hidden="true" className="size-3 group-data-[state=indeterminate]/ck:hidden" strokeWidth={3.2} />
        <Minus aria-hidden="true" className="hidden size-3 group-data-[state=indeterminate]/ck:block" strokeWidth={3.2} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Checkbox = withRef(CheckboxImpl, "Checkbox")

export { Checkbox, choiceBaseClasses }
