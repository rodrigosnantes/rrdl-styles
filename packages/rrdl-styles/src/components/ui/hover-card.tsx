import * as React from "react"
import { HoverCard as HoverCardPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, useControllableOpen } from "@/lib/motion"
import { AnimatedFloating } from "@/lib/animated-floating"

const HoverCardOpen = createOpenContext("HoverCardOpen")

/**
 * Prévia ao passar o mouse (ou focar) um link: abre em 300ms, fecha em 150ms.
 * Só para conteúdo complementar — em toque não há hover, então nada essencial
 * pode depender dela.
 */
function HoverCardImpl({
  openDelay = 300,
  closeDelay = 150,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <HoverCardOpen.Provider value={current}>
      <HoverCardPrimitive.Root
        data-slot="hover-card"
        openDelay={openDelay}
        closeDelay={closeDelay}
        open={current}
        onOpenChange={setOpen}
        {...props}
      />
    </HoverCardOpen.Provider>
  )
}

function HoverCardTriggerImpl(props: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
}

/** Mesmo visual do Popover (`.pop`): 300px, p-4, raio 14, sombra lg, offset 8px. */
function HoverCardContentImpl({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <AnimatedFloating
      open={HoverCardOpen.useOpen()}
      Portal={HoverCardPrimitive.Portal}
      Content={HoverCardPrimitive.Content}
      originVar="--radix-hover-card-content-transform-origin"
      data-slot="hover-card-content"
      align={align}
      sideOffset={sideOffset}
      className={cn("z-50 w-[300px] max-w-[calc(100vw-32px)] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const HoverCard = withRef(HoverCardImpl, "HoverCard")
const HoverCardTrigger = withRef(HoverCardTriggerImpl, "HoverCardTrigger")
const HoverCardContent = withRef(HoverCardContentImpl, "HoverCardContent")

export { HoverCard, HoverCardTrigger, HoverCardContent }
