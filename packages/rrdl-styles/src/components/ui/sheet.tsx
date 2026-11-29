import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { IconButton } from "@/components/ui/tooltip"
import {
  dialogDescriptionClasses,
  dialogTitleClasses,
  focusFirstField,
} from "@/components/ui/dialog"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, fades, springs, useControllableOpen } from "@/lib/motion"
import { AnimatedModal } from "@/lib/animated-modal"

const SheetOpen = createOpenContext("SheetOpen")

function SheetImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <SheetOpen.Provider value={current}>
      <SheetPrimitive.Root data-slot="sheet" open={current} onOpenChange={setOpen} {...props} />
    </SheetOpen.Provider>
  )
}

function SheetTriggerImpl(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetCloseImpl(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

type SheetSide = "left" | "right" | "top" | "bottom"

const sideClasses: Record<SheetSide, string> = {
  left: "inset-y-0 left-0 h-full w-[420px] max-w-[calc(100vw-40px)] border-r",
  right: "inset-y-0 right-0 h-full w-[420px] max-w-[calc(100vw-40px)] border-l",
  top: "inset-x-0 top-0 max-h-[85dvh] rounded-b-3xl border-b",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-3xl border-t",
}

/** Entra deslizando pela borda escolhida (mola sem rebote) e sai rápido. */
const hiddenBySide: Record<SheetSide, { x?: string; y?: string }> = {
  left: { x: "-100%" },
  right: { x: "100%" },
  top: { y: "-100%" },
  bottom: { y: "100%" },
}

function sheetMotion(side: SheetSide) {
  const hidden = hiddenBySide[side]
  return {
    initial: hidden,
    animate: { x: 0, y: 0, transition: { ...springs.smooth, damping: 40 } },
    exit: { ...hidden, transition: { ...fades.out, duration: 0.18 } },
  }
}

interface SheetContentProps extends React.ComponentProps<typeof SheetPrimitive.Content> {
  /** Lado de onde a gaveta entra. Laterais: 420px; topo/base: altura do conteúdo (máx. 85%). */
  side?: SheetSide
}

/**
 * Painel que entra pela borda da tela, com overlay `bg-backdrop`. Use para
 * formulários e detalhes longos que não cabem num Dialog de 460px. Monte com
 * `SheetHeader`, `SheetBody` e `SheetFooter`.
 */
function SheetContentImpl({ className, children, side = "right", onOpenAutoFocus, ...props }: SheetContentProps) {
  return (
    <AnimatedModal
      open={SheetOpen.useOpen()}
      primitives={SheetPrimitive}
      overlaySlot="sheet-overlay"
      contentClassName={cn(
        "fixed z-50 flex flex-col border-border bg-card text-foreground shadow-lg outline-none",
        sideClasses[side],
        className
      )}
      contentMotion={sheetMotion(side)}
      data-slot="sheet-content"
      data-side={side}
      onOpenAutoFocus={onOpenAutoFocus ?? focusFirstField}
      {...props}
    >
      {children}
    </AnimatedModal>
  )
}

interface SheetHeaderProps extends React.ComponentProps<"div"> {
  /** Mostra o botão fechar (ghost icon-sm) no topo à direita. Padrão: true. */
  closeButton?: boolean
}

function SheetHeaderImpl({ className, closeButton = true, children, ...props }: SheetHeaderProps) {
  return (
    <div data-slot="sheet-header" className={cn("flex shrink-0 items-start gap-3 px-6 pt-6 pb-4 max-sm:px-5", className)} {...props}>
      <div className="min-w-0 flex-1">{children}</div>
      {closeButton ? (
        <SheetPrimitive.Close asChild>
          <IconButton label="Fechar" size="icon-sm" tooltipSide="left">
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </IconButton>
        </SheetPrimitive.Close>
      ) : null}
    </div>
  )
}

/** Área rolável entre cabeçalho e rodapé. */
function SheetBodyImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn("flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pb-6 max-sm:px-5", className)}
      {...props}
    />
  )
}

/** Rodapé fixo, ações à direita (mesma regra do Dialog: `secondary` + ação). */
function SheetFooterImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("flex shrink-0 flex-wrap justify-end gap-2.5 border-t border-border px-6 py-4 max-sm:px-5", className)}
      {...props}
    />
  )
}

function SheetTitleImpl({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn(dialogTitleClasses, className)} {...props} />
}

function SheetDescriptionImpl({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(dialogDescriptionClasses, className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Sheet = withRef(SheetImpl, "Sheet")
const SheetTrigger = withRef(SheetTriggerImpl, "SheetTrigger")
const SheetClose = withRef(SheetCloseImpl, "SheetClose")
const SheetContent = withRef(SheetContentImpl, "SheetContent")
const SheetHeader = withRef(SheetHeaderImpl, "SheetHeader")
const SheetBody = withRef(SheetBodyImpl, "SheetBody")
const SheetFooter = withRef(SheetFooterImpl, "SheetFooter")
const SheetTitle = withRef(SheetTitleImpl, "SheetTitle")
const SheetDescription = withRef(SheetDescriptionImpl, "SheetDescription")

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetBody, SheetFooter, SheetTitle, SheetDescription }
export type { SheetContentProps, SheetHeaderProps, SheetSide }
