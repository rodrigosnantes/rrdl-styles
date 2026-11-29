import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { IconButton } from "@/components/ui/tooltip"
import { withRef } from "@/lib/with-ref"

/** Referência: `.alert`, `.alert-info|ok|warn|err` */
const alertVariants = cva("flex items-start gap-3 rounded-xl border px-4 py-3.5 text-foreground", {
  variants: {
    variant: {
      info: "border-brand-border bg-brand-tint-2",
      success: "border-success-border bg-success-bg",
      warning: "border-warning-border bg-warning-bg",
      destructive: "border-destructive-border bg-destructive-bg",
    },
  },
  defaultVariants: { variant: "info" },
})

const alertIcon = {
  info: { Icon: Info, className: "text-brand-link" },
  success: { Icon: CircleCheck, className: "text-success" },
  warning: { Icon: TriangleAlert, className: "text-warning" },
  destructive: { Icon: CircleX, className: "text-destructive" },
} as const

interface AlertProps extends Omit<React.ComponentProps<"div">, "title">, VariantProps<typeof alertVariants> {
  title?: React.ReactNode
  /** Substitui o ícone padrão da variante. `null` remove. */
  icon?: React.ReactNode
  /** Ação opcional abaixo da descrição (ex.: `Button size="sm" variant="secondary"`). */
  action?: React.ReactNode
  /** Mostra o botão fechar (ghost icon-sm). */
  onClose?: () => void
}

function AlertImpl({ className, variant, title, icon, action, onClose, children, ...props }: AlertProps) {
  const v = variant ?? "info"
  const { Icon, className: iconClass } = alertIcon[v]
  return (
    <div
      data-slot="alert"
      role={v === "destructive" ? "alert" : "status"}
      className={cn(alertVariants({ variant: v }), className)}
      {...props}
    >
      {icon === undefined ? (
        <Icon size={18} strokeWidth={1.9} aria-hidden="true" className={cn("mt-px shrink-0", iconClass)} />
      ) : icon === null ? null : (
        <span aria-hidden="true" className={cn("mt-px flex shrink-0 [&_svg]:size-[18px]", iconClass)}>
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1">
        {title != null ? <AlertTitle>{title}</AlertTitle> : null}
        {children != null ? <AlertDescription>{children}</AlertDescription> : null}
        {action != null ? <div className="mt-2.5 flex flex-wrap items-center gap-3">{action}</div> : null}
      </div>
      {onClose ? (
        <IconButton label="Fechar" size="icon-sm" className="-mt-1.5 -mr-1.5 ml-auto" onClick={onClose}>
          <X size={16} strokeWidth={2} aria-hidden="true" />
        </IconButton>
      ) : null}
    </div>
  )
}

function AlertTitleImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn("text-sm font-semibold", className)} {...props} />
}

function AlertDescriptionImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="alert-description" className={cn("mt-0.5 text-[13px] text-foreground-2", className)} {...props} />
  )
}

/* ---------- Banner de emergência ---------- */

interface BannerProps extends React.ComponentProps<"div"> {
  /** Texto do botão interno (ex.: "Ver plano"). */
  actionLabel?: React.ReactNode
  onAction?: () => void
}

/**
 * Referência: `.banner` — fundo PAE, texto branco. O botão da referência
 * (`bg-white/16`) dava 3,99:1; escurecido para `bg-black/20` (hover `/30`) para passar AA.
 */
function BannerImpl({ className, children, actionLabel, onAction, ...props }: BannerProps) {
  return (
    <div
      data-slot="banner"
      role="alert"
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-xl bg-pae px-4 py-3 text-destructive-foreground",
        className
      )}
      {...props}
    >
      <TriangleAlert size={18} strokeWidth={2} aria-hidden="true" className="shrink-0" />
      <span className="flex-[1_1_240px] text-sm [&_strong]:font-semibold">{children}</span>
      {actionLabel != null ? (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center rounded-sm border-0 bg-black/20 px-3 text-[13px] font-semibold text-inherit transition-colors duration-150 hover:bg-black/30 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-white/50"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Alert = withRef(AlertImpl, "Alert")
const AlertTitle = withRef(AlertTitleImpl, "AlertTitle")
const AlertDescription = withRef(AlertDescriptionImpl, "AlertDescription")
const Banner = withRef(BannerImpl, "Banner")

export { Alert, AlertTitle, AlertDescription, alertVariants, Banner }
export type { AlertProps, BannerProps }
