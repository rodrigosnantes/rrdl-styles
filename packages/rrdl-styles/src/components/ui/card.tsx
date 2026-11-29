import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Referência: `.card` — raio 18, p-6 (p-7 em configuração, p-5 no mobile). */
const cardVariants = cva("rounded-3xl border border-border bg-card text-card-foreground", {
  variants: {
    padding: {
      default: "p-6 max-sm:p-5",
      settings: "p-7 max-sm:p-5",
      none: "p-0",
    },
  },
  defaultVariants: { padding: "default" },
})

function CardImpl({ className, padding, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return <div data-slot="card" className={cn(cardVariants({ padding }), className)} {...props} />
}

function CardHeaderImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("mb-4 flex flex-col", className)} {...props} />
}

/** H3: 16/600, tracking -0.01em. */
function CardTitleImpl({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("m-0 text-base leading-snug font-semibold tracking-[-0.01em] text-foreground", className)}
      {...props}
    />
  )
}

function CardDescriptionImpl({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("mt-1.5 mb-0 text-[13px] text-muted-foreground", className)} {...props} />
}

function CardContentImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn(className)} {...props} />
}

function CardFooterImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("mt-4 flex items-center gap-2.5", className)} {...props} />
}

/* ---------- SettingsCard ---------- */

interface SettingsCardProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
}

/**
 * Explicação à esquerda, campos à direita; empilha sozinho em telas estreitas.
 * Colunas: texto `flex-[1_1_220px] max-w-[300px]`, campos `flex-[999_1_380px]`.
 */
function SettingsCardImpl({ title, description, className, children, ...props }: SettingsCardProps) {
  const titleId = React.useId()
  return (
    <section
      data-slot="settings-card"
      aria-labelledby={titleId}
      className={cn(cardVariants({ padding: "settings" }), "flex flex-wrap gap-x-10 gap-y-5", className)}
      {...props}
    >
      <div className="max-w-[300px] flex-[1_1_220px]">
        <CardTitle id={titleId}>{title}</CardTitle>
        {description != null ? <CardDescription>{description}</CardDescription> : null}
      </div>
      <div className="min-w-0 flex-[999_1_380px]">{children}</div>
    </section>
  )
}

/* ---------- StatTile ---------- */

type StatStatus = "success" | "warning" | "destructive" | "neutral"

const statDot: Record<StatStatus, string> = {
  success: "bg-success-dot",
  warning: "bg-warning-dot",
  destructive: "bg-destructive-solid",
  neutral: "bg-border-strong",
}

interface StatTileProps extends Omit<React.ComponentProps<"div">, "title"> {
  label: React.ReactNode
  value: React.ReactNode
  /** Bolinha de status de 8px antes do valor. */
  status?: StatStatus
  /** Valor em Geist Mono 13/500 (coordenadas). */
  mono?: boolean
}

/** Referência: `.tile` */
function StatTileImpl({ label, value, status, mono, className, ...props }: StatTileProps) {
  return (
    <div
      data-slot="stat-tile"
      className={cn("min-w-0 rounded-xl border border-border bg-surface-2 px-4 py-3.5", className)}
      {...props}
    >
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div
        className={cn(
          "mt-1 flex items-center gap-2 text-sm font-semibold text-foreground",
          mono && "font-mono text-[13px] font-medium"
        )}
      >
        {status ? <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", statDot[status])} /> : null}
        <span className="min-w-0 truncate">{value}</span>
      </div>
    </div>
  )
}

/* ---------- ListItem ---------- */

interface ListItemProps extends Omit<React.ComponentProps<"div">, "title"> {
  icon: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Botões à direita (ex.: IconButton "Baixar"). */
  actions?: React.ReactNode
  /** Destaque (ex.: CAV vigente). */
  highlight?: boolean
}

/** Referência: `.item`, `.item.hl`, `.badge-ico` */
function ListItemImpl({ icon, title, description, actions, highlight, className, ...props }: ListItemProps) {
  return (
    <div
      data-slot="list-item"
      data-highlight={highlight || undefined}
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border py-3 pr-2.5 pl-3.5",
        highlight && "border-brand-border bg-brand-tint-2",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-icon [&_svg]:size-[18px]",
          highlight && "border border-brand-border bg-card text-brand-link"
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="font-semibold text-foreground">{title}</div>
        {description != null ? (
          <div className={cn("text-xs text-muted-foreground", highlight && "font-medium text-brand-text")}>
            {description}
          </div>
        ) : null}
      </div>
      {actions != null ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </div>
  )
}

/* ---------- EmptyState ---------- */

interface EmptyStateProps extends Omit<React.ComponentProps<"div">, "title"> {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Normalmente um `Button variant="secondary" size="sm"`. */
  action?: React.ReactNode
}

/** Referência: card centralizado com `.badge-ico` de 44px. */
function EmptyStateImpl({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn("flex flex-col items-center justify-center gap-2.5 text-center", className)}
      {...props}
    >
      {icon != null ? (
        <span
          aria-hidden="true"
          className="inline-flex size-11 items-center justify-center rounded-lg bg-muted text-icon [&_svg]:size-5"
        >
          {icon}
        </span>
      ) : null}
      <div>
        <div className="text-sm font-semibold text-foreground">{title}</div>
        {description != null ? <div className="text-[13px] text-muted-foreground">{description}</div> : null}
      </div>
      {action}
    </div>
  )
}

/** Grade de cards sem breakpoint: `minmax(min(100%,260px),1fr)`. */
function CardGridImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-grid"
      className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Card = withRef(CardImpl, "Card")
const CardHeader = withRef(CardHeaderImpl, "CardHeader")
const CardTitle = withRef(CardTitleImpl, "CardTitle")
const CardDescription = withRef(CardDescriptionImpl, "CardDescription")
const CardContent = withRef(CardContentImpl, "CardContent")
const CardFooter = withRef(CardFooterImpl, "CardFooter")
const SettingsCard = withRef(SettingsCardImpl, "SettingsCard")
const StatTile = withRef(StatTileImpl, "StatTile")
const ListItem = withRef(ListItemImpl, "ListItem")
const EmptyState = withRef(EmptyStateImpl, "EmptyState")
const CardGrid = withRef(CardGridImpl, "CardGrid")

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardGrid,
  cardVariants,
  SettingsCard,
  StatTile,
  ListItem,
  EmptyState,
}
export type { SettingsCardProps, StatTileProps, StatStatus, ListItemProps, EmptyStateProps }
