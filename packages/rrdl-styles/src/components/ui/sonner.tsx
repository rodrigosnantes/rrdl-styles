import * as React from "react"
import { Toaster as Sonner, toast as sonnerToast, type ToasterProps } from "sonner"
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { withRef } from "@/lib/with-ref"

type ToastVariant = "success" | "info" | "warning" | "destructive"

const toastIcon: Record<ToastVariant, { Icon: typeof Info; className: string }> = {
  success: { Icon: CircleCheck, className: "text-success" },
  info: { Icon: Info, className: "text-brand-link" },
  warning: { Icon: TriangleAlert, className: "text-warning" },
  destructive: { Icon: CircleX, className: "text-destructive" },
}

interface ToastCardProps extends Omit<React.ComponentProps<"div">, "title"> {
  variant?: ToastVariant
  title: React.ReactNode
  description?: React.ReactNode
  /** Mostra o botão fechar (ghost icon-sm). */
  onClose?: () => void
}

/** Visual do toast. Referência: `.toast` — 380px, raio 14, sombra lg. */
function ToastCardImpl({ variant = "info", title, description, onClose, className, ...props }: ToastCardProps) {
  const { Icon, className: iconClass } = toastIcon[variant]
  return (
    <div
      data-slot="toast"
      role={variant === "destructive" ? "alert" : "status"}
      className={cn(
        "flex w-[380px] max-w-full items-start gap-3 rounded-xl border border-border bg-card py-3.5 pr-2.5 pl-4 text-foreground shadow-lg",
        className
      )}
      {...props}
    >
      <Icon size={18} strokeWidth={1.9} aria-hidden="true" className={cn("mt-px shrink-0", iconClass)} />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold">{title}</div>
        {description != null ? <div className="mt-0.5 text-[13px] text-foreground-2">{description}</div> : null}
      </div>
      {onClose ? (
        // Sem Tooltip aqui: o toast some sozinho e o tooltip ficaria órfão.
        <Button variant="ghost" size="icon-sm" aria-label="Fechar" className="-my-1" onClick={onClose}>
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  )
}

/** Área de toasts: canto inferior direito, 4000ms, no máximo 3 visíveis, `aria-live="polite"`. */
function ToasterImpl({ ...props }: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      duration={4000}
      visibleToasts={3}
      gap={10}
      offset={24}
      mobileOffset={12}
      containerAriaLabel="Notificações"
      toastOptions={{ unstyled: true }}
      {...props}
    />
  )
}

interface ToastOptions {
  description?: React.ReactNode
  duration?: number
  id?: string | number
}

function show(variant: ToastVariant, title: React.ReactNode, opts: ToastOptions = {}) {
  return sonnerToast.custom(
    (id) => (
      <ToastCard
        variant={variant}
        title={title}
        description={opts.description}
        onClose={() => sonnerToast.dismiss(id)}
      />
    ),
    { duration: opts.duration, id: opts.id }
  )
}

/** API de toasts com o visual do rrdl-styles. */
const toast = {
  success: (title: React.ReactNode, opts?: ToastOptions) => show("success", title, opts),
  info: (title: React.ReactNode, opts?: ToastOptions) => show("info", title, opts),
  warning: (title: React.ReactNode, opts?: ToastOptions) => show("warning", title, opts),
  error: (title: React.ReactNode, opts?: ToastOptions) => show("destructive", title, opts),
  dismiss: (id?: string | number) => sonnerToast.dismiss(id),
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const ToastCard = withRef(ToastCardImpl, "ToastCard")
const Toaster = withRef(ToasterImpl, "Toaster")

export { Toaster, ToastCard, toast }
export type { ToastCardProps, ToastVariant, ToastOptions }
