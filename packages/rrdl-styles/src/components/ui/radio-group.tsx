import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { choiceBaseClasses } from "@/components/ui/checkbox"
import { withRef } from "@/lib/with-ref"

function RadioGroupImpl({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("flex flex-col gap-3.5", className)}
      {...props}
    />
  )
}

/** Referência: `.rd` — miolo branco de 8px quando marcado. */
function RadioGroupItemImpl({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        choiceBaseClasses,
        "rounded-full data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="block size-2 rounded-full bg-primary-foreground" />
    </RadioGroupPrimitive.Item>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const RadioGroup = withRef(RadioGroupImpl, "RadioGroup")
const RadioGroupItem = withRef(RadioGroupItemImpl, "RadioGroupItem")

export { RadioGroup, RadioGroupItem }
