import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { IconButton } from "@/components/ui/tooltip"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, fades, springs, useControllableOpen } from "@/lib/motion"
import { AnimatedModal } from "@/lib/animated-modal"

/* ---------- peças compartilhadas com AlertDialog e Sheet ---------- */

/** Referência: `.overlay` (a animação vem do motion). */
const overlayClasses = "fixed inset-0 z-50 bg-backdrop"

/**
 * Referência: `.dlg` — 460px, p-6, raio 18, gap 16. A centralização (-50%) é
 * feita pelo motion (`x`/`y`), que controla o `transform` do elemento.
 */
const dialogContentClasses = cn(
  "fixed top-1/2 left-1/2 z-50 flex w-[460px] max-w-[calc(100%-40px)] flex-col gap-4",
  "max-h-[calc(100dvh-40px)] overflow-y-auto rounded-3xl border border-border bg-card p-6 text-foreground shadow-lg outline-none"
)

/** Centralização por classe, só quando o conteúdo é usado fora de um Root do rrdl. */
const dialogCenterClasses = "-translate-x-1/2 -translate-y-1/2"

/** Entrada/saída do dialog: sobe 2% e cresce de 96%, mantendo o centro em -50%. */
const dialogMotion = {
  initial: { opacity: 0, scale: 0.96, x: "-50%", y: "-48%" },
  animate: { opacity: 1, scale: 1, x: "-50%", y: "-50%", transition: springs.smooth },
  exit: { opacity: 0, scale: 0.97, x: "-50%", y: "-49%", transition: fades.out },
}

/** Referência: `.dlg-ico` — 40px, raio 12. */
const dialogIconVariants = cva("inline-flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg]:size-5", {
  variants: {
    variant: {
      default: "bg-brand-tint text-brand-link",
      destructive: "bg-destructive-bg text-destructive",
      warning: "bg-warning-bg text-warning",
      success: "bg-success-bg text-success",
    },
  },
  defaultVariants: { variant: "default" },
})

function DialogIconImpl({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof dialogIconVariants>) {
  return <span aria-hidden="true" data-slot="dialog-icon" className={cn(dialogIconVariants({ variant }), className)} {...props} />
}

/** Rodapé alinhado à direita com gap 10px. Referência: `.dlg-foot` */
function DialogFooterImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="dialog-footer" className={cn("mt-1 flex flex-wrap justify-end gap-2.5", className)} {...props} />
  )
}

/* ---------- Dialog ---------- */

const DialogOpen = createOpenContext("DialogOpen")

function DialogImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <DialogOpen.Provider value={current}>
      <DialogPrimitive.Root data-slot="dialog" open={current} onOpenChange={setOpen} {...props} />
    </DialogOpen.Provider>
  )
}

function DialogTriggerImpl(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogCloseImpl(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

/**
 * Ao abrir, foca o primeiro campo (ou `[data-autofocus]`); sem campos, foca o
 * próprio dialog. Assim o tooltip do botão fechar não abre sozinho e o
 * primeiro Esc já fecha o dialog.
 */
function focusFirstField(event: Event) {
  const content = event.currentTarget as HTMLElement | null
  if (!content) return
  event.preventDefault()
  const target = content.querySelector<HTMLElement>(
    "[data-autofocus], input:not([type=hidden]):not([disabled]):not([tabindex='-1']), textarea:not([disabled]), select:not([disabled])"
  )
  ;(target ?? content).focus()
}

function DialogContentImpl({
  className,
  children,
  onOpenAutoFocus,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <AnimatedModal
      open={DialogOpen.useOpen()}
      primitives={DialogPrimitive}
      overlaySlot="dialog-overlay"
      contentClassName={cn(dialogContentClasses, className)}
      fallbackClassName={dialogCenterClasses}
      contentMotion={dialogMotion}
      data-slot="dialog-content"
      onOpenAutoFocus={onOpenAutoFocus ?? focusFirstField}
      {...props}
    >
      {children}
    </AnimatedModal>
  )
}

interface DialogHeaderProps extends React.ComponentProps<"div"> {
  /** Ícone opcional à esquerda (use `DialogIcon`). */
  icon?: React.ReactNode
  /** Mostra o botão fechar (ghost icon-sm) no topo à direita. */
  closeButton?: boolean
}

function DialogHeaderImpl({ className, icon, closeButton, children, ...props }: DialogHeaderProps) {
  return (
    <div data-slot="dialog-header" className={cn("flex items-start", icon ? "gap-3.5" : "gap-3", className)} {...props}>
      {icon}
      <div className="min-w-0 flex-1">{children}</div>
      {closeButton ? (
        <DialogPrimitive.Close asChild>
          <IconButton label="Fechar" size="icon-sm">
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </IconButton>
        </DialogPrimitive.Close>
      ) : null}
    </div>
  )
}

const titleClasses = "m-0 text-lg leading-snug font-semibold tracking-[-0.01em] text-foreground"
const descriptionClasses = "mt-1 mb-0 text-sm text-foreground-2"

function DialogTitleImpl({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" className={cn(titleClasses, className)} {...props} />
}

function DialogDescriptionImpl({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description data-slot="dialog-description" className={cn(descriptionClasses, className)} {...props} />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const DialogIcon = withRef(DialogIconImpl, "DialogIcon")
const DialogFooter = withRef(DialogFooterImpl, "DialogFooter")
const Dialog = withRef(DialogImpl, "Dialog")
const DialogTrigger = withRef(DialogTriggerImpl, "DialogTrigger")
const DialogClose = withRef(DialogCloseImpl, "DialogClose")
const DialogContent = withRef(DialogContentImpl, "DialogContent")
const DialogHeader = withRef(DialogHeaderImpl, "DialogHeader")
const DialogTitle = withRef(DialogTitleImpl, "DialogTitle")
const DialogDescription = withRef(DialogDescriptionImpl, "DialogDescription")

export {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogIcon,
  dialogIconVariants,
  overlayClasses,
  dialogContentClasses,
  dialogCenterClasses,
  dialogMotion,
  focusFirstField,
  titleClasses as dialogTitleClasses,
  descriptionClasses as dialogDescriptionClasses,
}
export type { DialogHeaderProps }
