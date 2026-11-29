import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, fades, springs, useControllableOpen } from "@/lib/motion"
import { AnimatedFloating } from "@/lib/animated-floating"

const TooltipOpen = createOpenContext("TooltipOpen")

/** Tooltip: aparece rápido e quase sem escala, para não distrair. */
const tooltipMotion = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1, transition: { ...springs.snappy, stiffness: 700 } },
  exit: { opacity: 0, transition: { ...fades.out, duration: 0.08 } },
}

function TooltipProviderImpl({ delayDuration = 300, ...props }: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />
}

/** Funciona sozinho: inclui o próprio Provider (delay 300ms). */
function TooltipImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <TooltipProvider>
      <TooltipOpen.Provider value={current}>
        <TooltipPrimitive.Root data-slot="tooltip" open={current} onOpenChange={setOpen} {...props} />
      </TooltipOpen.Provider>
    </TooltipProvider>
  )
}

function TooltipTriggerImpl(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

interface TooltipContentProps extends React.ComponentProps<typeof TooltipPrimitive.Content> {
  /** Largura máxima de 240px com quebra de linha. */
  wide?: boolean
}

/** Referência: `.tt`, `.tt.b`, `.tt.r`, `.tt.wide` */
function TooltipContentImpl({ className, sideOffset = 8, wide, children, ...props }: TooltipContentProps) {
  return (
    <AnimatedFloating
      open={TooltipOpen.useOpen()}
      Portal={TooltipPrimitive.Portal}
      Content={TooltipPrimitive.Content}
      originVar="--radix-tooltip-content-transform-origin"
      motionProps={tooltipMotion}
      data-slot="tooltip-content"
      sideOffset={sideOffset}
      className={cn(
        "z-50 rounded-sm bg-tooltip px-2.5 py-1.5 text-xs leading-[1.4] font-medium text-tooltip-foreground shadow-lg",
        wide ? "w-max max-w-[240px] whitespace-normal" : "whitespace-nowrap",
        className
      )}
      {...props}
    >
      {children}
      <TooltipPrimitive.Arrow width={10} height={5} className="fill-tooltip" />
    </AnimatedFloating>
  )
}

interface IconButtonProps extends Omit<ButtonProps, "aria-label" | "size"> {
  /** Nome acessível e texto do tooltip (obrigatório). */
  label: string
  size?: "icon" | "icon-sm" | "icon-lg"
  tooltipSide?: React.ComponentProps<typeof TooltipPrimitive.Content>["side"]
  /** Texto do tooltip, se diferente do `label`. */
  tooltip?: React.ReactNode
}

/** Botão só com ícone: sempre tem `aria-label` e Tooltip (hover e foco). */
function IconButtonImpl({ label, size = "icon", tooltipSide = "top", tooltip, variant = "ghost", ...props }: IconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button aria-label={label} size={size} variant={variant} {...props} />
      </TooltipTrigger>
      <TooltipContent side={tooltipSide}>{tooltip ?? label}</TooltipContent>
    </Tooltip>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const TooltipProvider = withRef(TooltipProviderImpl, "TooltipProvider")
const Tooltip = withRef(TooltipImpl, "Tooltip")
const TooltipTrigger = withRef(TooltipTriggerImpl, "TooltipTrigger")
const TooltipContent = withRef(TooltipContentImpl, "TooltipContent")
const IconButton = withRef(IconButtonImpl, "IconButton")

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, IconButton }
export type { IconButtonProps, TooltipContentProps }
