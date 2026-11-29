import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { Check, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { inputBaseClasses, inputOpenClasses } from "@/components/ui/input"
import { withRef } from "@/lib/with-ref"

function SelectImpl(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroupImpl(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValueImpl(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

/**
 * Gatilho idêntico ao Input (`.inp.trigger`). Aberto: estilo de foco e
 * chevron girado 180°.
 */
function SelectTriggerImpl({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        inputBaseClasses,
        inputOpenClasses,
        "group/trigger relative cursor-pointer items-center justify-between gap-2 pr-10 text-left",
        "data-[placeholder]:text-muted-foreground [&>span]:truncate",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown
          aria-hidden="true"
          size={16}
          strokeWidth={2}
          className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-icon transition-transform duration-150 group-data-[state=open]/trigger:rotate-180"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** Referência: `.menu` — p-1.5, raio 12, sombra lg, 6px abaixo do gatilho. */
function SelectContentImpl({
  className,
  children,
  position = "popper",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={sideOffset}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-hidden",
          "rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg",
          position === "popper" && "w-(--radix-select-trigger-width)",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          className
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="flex flex-col gap-0.5">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

/** Referência: `.opt`, `.opt.on` (Check à direita). */
function SelectItemImpl({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 text-sm text-foreground-2 outline-none select-none",
        "data-[highlighted]:bg-muted data-[highlighted]:text-foreground",
        "data-[state=checked]:bg-brand-tint data-[state=checked]:font-semibold data-[state=checked]:text-brand-text",
        "data-[state=checked]:data-[highlighted]:shadow-[inset_0_0_0_1.5px_var(--rrdl-primary)]",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="flex">
        <Check size={16} strokeWidth={2.2} aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectLabelImpl({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-2.5 pt-1.5 pb-1 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase", className)}
      {...props}
    />
  )
}

function SelectSeparatorImpl({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={cn("mx-0.5 my-1 h-px bg-border", className)} {...props} />
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Select = withRef(SelectImpl, "Select")
const SelectGroup = withRef(SelectGroupImpl, "SelectGroup")
const SelectValue = withRef(SelectValueImpl, "SelectValue")
const SelectTrigger = withRef(SelectTriggerImpl, "SelectTrigger")
const SelectContent = withRef(SelectContentImpl, "SelectContent")
const SelectItem = withRef(SelectItemImpl, "SelectItem")
const SelectLabel = withRef(SelectLabelImpl, "SelectLabel")
const SelectSeparator = withRef(SelectSeparatorImpl, "SelectSeparator")

export { Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectItem, SelectLabel, SelectSeparator }
