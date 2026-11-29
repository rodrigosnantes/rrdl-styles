import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

type SegmentedProps = Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive.Root>,
  "type" | "value" | "defaultValue" | "onValueChange"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

/**
 * Segmentado (escolha única). Referência: `.seg` / `.seg button.on`.
 * Não permite "desmarcar" a opção ativa. No mobile ocupa a largura toda
 * com colunas iguais.
 */
function SegmentedImpl({ className, value, defaultValue, onValueChange, ...props }: SegmentedProps) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const current = value ?? inner
  return (
    <ToggleGroupPrimitive.Root
      type="single"
      data-slot="segmented"
      value={current}
      onValueChange={(next) => {
        if (!next) return
        if (value === undefined) setInner(next)
        onValueChange?.(next)
      }}
      className={cn(
        "inline-flex gap-0.5 rounded-lg bg-muted p-1",
        "max-sm:grid max-sm:w-full max-sm:auto-cols-fr max-sm:grid-flow-col",
        className
      )}
      {...props}
    />
  )
}

function SegmentedItemImpl({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="segmented-item"
      className={cn(
        "inline-flex h-[34px] min-w-16 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent px-3.5",
        "text-[13px] font-semibold whitespace-nowrap text-muted-foreground transition-[background-color,color,box-shadow] duration-150",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        "data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-xs",
        "disabled:cursor-not-allowed disabled:opacity-45 max-sm:h-[38px]",
        className
      )}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Segmented = withRef(SegmentedImpl, "Segmented")
const SegmentedItem = withRef(SegmentedItemImpl, "SegmentedItem")

export { Segmented, SegmentedItem }
export type { SegmentedProps }
